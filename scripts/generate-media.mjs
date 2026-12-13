// Generate atmosphere stills for the site from media/prompts.json with Cloudflare Workers AI,
// convert them to AVIF/WebP with sharp, and record them in src/data/media.json so pages pick
// them up on the next build. Every generated image is flagged ai: true and labelled on the site.
//
// Usage: node scripts/generate-media.mjs [--only=key1,key2] [--limit=N] [--dry] [--force] [--model=...] [--budget=N]
//   CF_ACCOUNT_ID   Cloudflare account id (required)
//   CF_API_TOKEN    Workers AI token; may instead be injected by a network proxy (a placeholder is sent)
//   RAW_DIR         where every raw take is kept (default media/generated), so weak ones can be compared
//   Behind an HTTPS proxy, run with NODE_USE_ENV_PROXY=1.
//
// Cost. Workers AI bills in neurons; the free allocation is 10,000 a day. Published rates:
//   flux-2-klein-4b  ~26 neurons per 512x512 output tile   -> about 160 for a 1536x864 still (default)
//   flux-1-schnell   4.8 per tile + 9.6 per step           -> about 96 for 1024x1024 at 8 steps
//   lucid-origin / phoenix-1.0  530-636 per tile           -> 2,000+ per still, not used
// The script estimates neurons per call and stops at --budget (default 6000) so a run stays free.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ACCOUNT = process.env.CF_ACCOUNT_ID;
const TOKEN = process.env.CF_API_TOKEN || 'proxy-injected';
if (!ACCOUNT) { console.error('Set CF_ACCOUNT_ID'); process.exit(1); }
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const only = args.only ? String(args.only).split(',') : null, limit = args.limit ? +args.limit : Infinity;
const budget = args.budget ? +args.budget : 6000;
const MODEL = args.model || '@cf/black-forest-labs/flux-2-klein-4b';
const P = JSON.parse(fs.readFileSync('media/prompts.json', 'utf8'));
const outDir = path.resolve('public/media'); fs.mkdirSync(outDir, { recursive: true });
const rawDir = path.resolve(process.env.RAW_DIR || 'media/generated'); fs.mkdirSync(rawDir, { recursive: true });
const manPath = path.resolve('src/data/media.json');
const manifest = fs.existsSync(manPath) ? JSON.parse(fs.readFileSync(manPath, 'utf8')) : {};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// output sizes per aspect ratio (multiples of 16, about 1.3 megapixels)
const SIZE = { '16:9': [1536, 864], '4:5': [1024, 1280], '4:3': [1280, 960], '3:2': [1536, 1024], '16:11': [1408, 976], '21:9': [1792, 768], '1:1': [1024, 1024], '9:16': [864, 1536] };
const tiles = (w, h) => Math.ceil(w / 512) * Math.ceil(h / 512);
const cost = (model, w, h) => model.includes('klein-4b') ? tiles(w, h) * 26.05 : model.includes('flux-1-schnell') ? 4 * 4.8 + 8 * 9.6 : 3000;

async function run(model, prompt, w, h) {
  const url = `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/ai/run/${model}`;
  for (let i = 0; i < 3; i++) {
    let r;
    if (model.includes('flux-2')) { // multipart input
      const fd = new FormData(); fd.append('prompt', prompt); fd.append('width', String(w)); fd.append('height', String(h));
      r = await fetch(url, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}` }, body: fd });
    } else {
      r = await fetch(url, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}`, 'content-type': 'application/json' }, body: JSON.stringify({ prompt, steps: 8 }) });
    }
    const t = await r.text();
    if (r.status === 429 || r.status >= 500) { console.warn(`  ${r.status}, retrying`); await sleep(6000 * (i + 1)); continue; }
    let j; try { j = JSON.parse(t); } catch { throw new Error(`${r.status}: ${t.slice(0, 200)}`); }
    if (!j.success || !j.result?.image) throw new Error(`${r.status}: ${JSON.stringify(j.errors).slice(0, 300)}`);
    return Buffer.from(j.result.image, 'base64');
  }
  throw new Error('gave up after retries');
}

async function still(s) {
  const [w, h] = SIZE[s.ratio] || SIZE['16:9'];
  const prompt = `${s.prompt} ${P.style}`;
  const buf = await run(MODEL, prompt, w, h);
  const n = fs.readdirSync(rawDir).filter((f) => f.startsWith(s.key + '-')).length + 1;
  fs.writeFileSync(path.join(rawDir, `${s.key}-${n}.jpg`), buf);
  const img = sharp(buf);
  const meta = await img.metadata();
  const base = path.join(outDir, s.key);
  await img.clone().avif({ quality: 52, effort: 5 }).toFile(base + '.avif');
  await img.clone().webp({ quality: 78 }).toFile(base + '.webp');
  manifest[s.key] = { avif: `/media/${s.key}.avif`, webp: `/media/${s.key}.webp`, w: meta.width, h: meta.height, alt: s.alt || '', ai: true, model: MODEL.replace(/^@cf\//, ''), take: n };
  return { n, neurons: cost(MODEL, w, h) };
}

console.log('model', MODEL, '· budget', budget, 'neurons');
let made = 0, spent = 0;
for (const s of P.stills) {
  if (only && !only.includes(s.key)) continue;
  if (s.skip && !only) { console.log('skip', s.key); continue; }
  if (made >= limit) break;
  if (manifest[s.key] && !args.force) { console.log('have', s.key); continue; }
  const [w, h] = SIZE[s.ratio] || SIZE['16:9'];
  if (spent + cost(MODEL, w, h) > budget) { console.log('budget reached; stopping'); break; }
  if (args.dry) { console.log('would make', s.key, w + 'x' + h, '~' + Math.round(cost(MODEL, w, h)), 'neurons'); made++; continue; }
  try {
    process.stdout.write(`making ${s.key} ${w}x${h} `);
    const { n, neurons } = await still(s); made++; spent += neurons;
    console.log(`ok (take ${n}, ~${Math.round(neurons)} neurons, run total ~${Math.round(spent)})`);
    fs.writeFileSync(manPath, JSON.stringify(manifest, null, 2));
  } catch (e) { console.log('failed:', e.message); }
}
fs.writeFileSync(manPath, JSON.stringify(manifest, null, 2));
console.log(`done: ${made} image(s), ~${Math.round(spent)} neurons. Rebuild the site (npm run build) to use them.`);
