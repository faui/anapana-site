// Deploy a project folder to Vercel via the REST API (the proxy injects the token).
// Usage: node deploy.mjs <projectDir> <teamId> <projectName> [--prod]
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const [dir, teamId, name] = process.argv.slice(2);
const prod = process.argv.includes('--prod');
const API = 'https://api.vercel.com';
const H = { Authorization: 'Bearer proxy-injected' };
const skip = new Set(['node_modules', 'dist', '.git', '.vercel', '.astro', '.DS_Store', 'planning', '.claude', '.terrain-cache']);

function walk(d, out = []) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (skip.has(e.name)) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

async function call(method, url, body, extra = {}) {
  const r = await fetch(API + url, { method, headers: { ...H, ...extra }, body });
  const t = await r.text();
  let j; try { j = JSON.parse(t); } catch { j = t; }
  if (!r.ok) throw new Error(`${method} ${url} -> ${r.status} ${t.slice(0, 400)}`);
  return j;
}

const q = `?teamId=${teamId}`;
// ensure project exists
try { await call('GET', `/v9/projects/${name}${q}`); console.log('project exists'); }
catch (e) {
  if (!String(e).includes('404')) throw e;
  await call('POST', `/v11/projects${q}`, JSON.stringify({ name, framework: 'astro' }), { 'Content-Type': 'application/json' });
  console.log('project created');
}

const files = walk(dir).map(p => {
  const data = fs.readFileSync(p);
  return { p, data, sha: crypto.createHash('sha1').update(data).digest('hex'), size: data.length, file: path.relative(dir, p).split(path.sep).join('/') };
});
console.log('files', files.length, 'bytes', files.reduce((a, f) => a + f.size, 0));
let n = 0;
for (const f of files) {
  await call('POST', `/v2/files${q}`, f.data, { 'Content-Type': 'application/octet-stream', 'x-vercel-digest': f.sha, 'Content-Length': String(f.size) });
  if (++n % 50 === 0) console.log('uploaded', n);
}
const dep = await call('POST', `/v13/deployments${q}&skipAutoDetectionConfirmation=1`, JSON.stringify({
  name, project: name, target: prod ? 'production' : undefined,
  files: files.map(f => ({ file: f.file, sha: f.sha, size: f.size })),
  projectSettings: { framework: 'astro', buildCommand: 'npm run build', outputDirectory: 'dist', installCommand: 'npm ci' },
}), { 'Content-Type': 'application/json' });
console.log('deployment', dep.id, dep.url, dep.readyState);
// wait for ready
for (let i = 0; i < 90; i++) {
  await new Promise(r => setTimeout(r, 10000));
  const s = await call('GET', `/v13/deployments/${dep.id}${q}`);
  process.stdout.write(s.readyState + ' ');
  if (['READY', 'ERROR', 'CANCELED'].includes(s.readyState)) { console.log('\nfinal', s.readyState, 'https://' + s.url, (s.alias || []).join(', ')); break; }
}
