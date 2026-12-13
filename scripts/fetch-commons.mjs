#!/usr/bin/env node
// Real photography of real places, from Wikimedia Commons (no key needed).
//
// Step 1, find candidates:   node scripts/fetch-commons.mjs search
//   Writes media/commons/candidates.json and small previews in media/commons/preview/
//   (one contact sheet per subject: media/commons/sheet-<subject>.jpg;
//   `sheets` rebuilds them from candidates.json without searching again).
// Step 2, look at the sheets, then list the chosen files in media/commons/picks.json:
//   { "place-rajgad": "File:Rajgad....jpg", ... }   (key = image slot used by the site)
// Step 3, fetch and convert:  node scripts/fetch-commons.mjs fetch
//   Writes public/photos/<slot>-{960,1920}.{avif,webp} and src/data/photos.json
//   (with author, licence and source for the credits page).
//
// Only CC0, CC BY and CC BY-SA files are accepted. Requests are paced and retried,
// as the Wikimedia API asks of automated clients.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIR = path.join(ROOT, 'media/commons');
const API = 'https://commons.wikimedia.org/w/api.php';
const UA = 'static-site-image-fetcher/1.0 (one-off build script)';

export const SUBJECTS = {
  rajgad: ['Rajgad fort', 'Rajgad Balekilla', 'Rajgad Padmavati machi'],
  torna: ['Torna fort', 'Torna fort Pune'],
  sinhagad: ['Sinhagad fort', 'Sinhagad Kalyan darwaja'],
  raigad: ['Raigad fort', 'Raigad fort Maharashtra'],
  janjira: ['Murud Janjira fort', 'Janjira fort sea'],
  korlai: ['Korlai fort', 'Korlai lighthouse'],
  karla: ['Karla caves chaitya', 'Karla caves'],
  bhaja: ['Bhaja caves', 'Bhaja caves stupas'],
  ajanta: ['Ajanta caves', 'Ajanta caves panorama', 'Ajanta cave painting'],
  ellora: ['Ellora Kailasa temple', 'Ellora caves'],
  kalsubai: ['Kalsubai peak', 'Kalsubai'],
  harishchandragad: ['Harishchandragad Konkan Kada', 'Harishchandragad'],
  monsoon: ['Sahyadri monsoon', 'Western Ghats monsoon Maharashtra', 'Malshej ghat monsoon', 'Tamhini ghat monsoon'],
  warli: ['Warli painting', 'Warli art'],
  malvani: ['Malvani fish thali', 'Malvani cuisine', 'Kombdi vade'],
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let last = 0;
async function get(url, { binary = false } = {}) {
  for (let attempt = 0; attempt < 10; attempt++) {
    const gap = url.includes('upload.wikimedia.org') ? 2500 : 1100;
    const wait = gap - (Date.now() - last); if (wait > 0) await sleep(wait);
    last = Date.now();
    const r = await fetch(url, { headers: { 'user-agent': UA, 'api-user-agent': UA } });
    if (r.status === 429 || r.status >= 500) {
      const ra = +(r.headers.get('retry-after') || 0);
      const backoff = Math.max(ra * 1000 + 2000, 5000 * (attempt + 1));
      console.warn(`  ${r.status}, waiting ${Math.round(backoff / 1000)} s`);
      await sleep(backoff); continue;
    }
    if (!r.ok) throw new Error(`${r.status} ${url}`);
    return binary ? Buffer.from(await r.arrayBuffer()) : r.json();
  }
  throw new Error(`gave up on ${url}`);
}

// Thumbnails are served from upload.wikimedia.org (the API may name another host).
const thumbUrl = (u = '') => u.replace('://thumb.wikimedia.org/', '://upload.wikimedia.org/').split('?')[0];
const strip = (h = '') => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
function licenceOk(short = '') {
  const s = short.toLowerCase().replace(/\s+/g, ' ');
  if (/\bnc\b|\bnd\b|non-?commercial|no ?deriv/.test(s)) return false;
  return s === 'cc0' || s.startsWith('cc0 ') || /^cc by(-sa)? \d/.test(s) || /^cc-by(-sa)?-\d/.test(s);
}

async function search(term) {
  const q = new URLSearchParams({
    action: 'query', format: 'json', formatversion: '2', generator: 'search', gsrsearch: `${term} filetype:bitmap`,
    gsrnamespace: '6', gsrlimit: '30', prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '330',
    iiextmetadatafilter: 'Artist|LicenseShortName|LicenseUrl|ImageDescription|Credit|AttributionRequired|ObjectName',
  });
  const d = await get(`${API}?${q}`);
  return (d.query?.pages || []).map((p) => ({ title: p.title, ii: p.imageinfo?.[0] })).filter((x) => x.ii);
}

async function cmdSearch() {
  await fs.mkdir(path.join(DIR, 'preview'), { recursive: true });
  const out = {};
  for (const [subject, terms] of Object.entries(SUBJECTS)) {
    const seen = new Map();
    for (const t of terms) {
      for (const { title, ii } of await search(t)) {
        const m = ii.extmetadata || {};
        const lic = m.LicenseShortName?.value || '';
        if (seen.has(title) || ii.mime !== 'image/jpeg' || ii.width < 1800 || ii.width < ii.height * 0.9 || !licenceOk(lic)) continue;
        seen.set(title, {
          title, width: ii.width, height: ii.height, thumb: thumbUrl(ii.thumburl), source: ii.descriptionurl,
          author: strip(m.Artist?.value), licence: lic, licenceUrl: m.LicenseUrl?.value || '',
          attributionRequired: (m.AttributionRequired?.value || 'true') !== 'false',
          description: strip(m.ImageDescription?.value).slice(0, 200),
        });
      }
    }
    const list = [...seen.values()].slice(0, 16);
    out[subject] = list;
    console.log(`${subject}: ${list.length} usable`);
    await sheet(subject, list);
  }
  await fs.writeFile(path.join(DIR, 'candidates.json'), JSON.stringify(out, null, 1));
}

async function sheet(subject, list) {
    const tiles = [];
    for (const [i, c] of list.entries()) {
      try {
        const buf = await get(c.thumb, { binary: true });
        const tile = await sharp(buf).resize(330, 220, { fit: 'cover' }).jpeg({ quality: 70 }).toBuffer();
        const label = Buffer.from(`<svg width="330" height="220"><rect width="34" height="26" fill="#000" opacity=".7"/><text x="8" y="19" font-size="16" fill="#fff" font-family="sans-serif">${i}</text></svg>`);
        tiles.push({ input: await sharp(tile).composite([{ input: label }]).toBuffer(), left: (i % 4) * 334, top: Math.floor(i / 4) * 224 });
      } catch (e) { console.warn('  preview failed', c.title, e.message); }
    }
    if (tiles.length) {
      await sharp({ create: { width: 4 * 334, height: Math.ceil(list.length / 4) * 224, channels: 3, background: '#111' } })
        .composite(tiles).jpeg({ quality: 75 }).toFile(path.join(DIR, `sheet-${subject}.jpg`));
    }
}

async function cmdSheets() {
  const cands = JSON.parse(await fs.readFile(path.join(DIR, 'candidates.json'), 'utf8'));
  const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7).split(',');
  for (const [subject, list] of Object.entries(cands)) {
    list.forEach((c) => (c.thumb = thumbUrl(c.thumb)));
    if (only && !only.includes(subject)) continue;
    await sheet(subject, list.slice(0, +(process.argv.find((a) => a.startsWith('--max='))?.slice(6) || 16))); console.log(subject);
  }
  await fs.writeFile(path.join(DIR, 'candidates.json'), JSON.stringify(cands, null, 1));
}

async function cmdFetch() {
  const picks = JSON.parse(await fs.readFile(path.join(DIR, 'picks.json'), 'utf8'));
  const cands = JSON.parse(await fs.readFile(path.join(DIR, 'candidates.json'), 'utf8'));
  const byTitle = new Map(Object.values(cands).flat().map((c) => [c.title, c]));
  const outDir = path.join(ROOT, 'public/photos');
  await fs.mkdir(outDir, { recursive: true });
  const manifestPath = path.join(ROOT, 'src/data/photos.json');
  const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8').catch(() => '{}'));
  for (const [slot, pick] of Object.entries(picks)) {
    const { title, alt = '', focus = 'center' } = typeof pick === 'string' ? { title: pick } : pick;
    const c = byTitle.get(title);
    if (!c) { console.warn(`not in candidates: ${title}`); continue; }
    if (manifest[slot]?.title === title && !process.argv.includes('--force')) { console.log(`${slot}: up to date`); continue; }
    const done = path.join(outDir, `${slot}-1920.webp`);
    const have = !process.argv.includes('--force') && await fs.access(done).then(() => true, () => false);
    let buf;
    if (have) buf = await fs.readFile(done); // converted on an earlier run: only rebuild the record
    else {
      const q = new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', titles: title, prop: 'imageinfo', iiprop: 'url', iiurlwidth: '1920' });
      try {
        const d = await get(`${API}?${q}`);
        buf = await get(thumbUrl(d.query.pages[0].imageinfo[0].thumburl), { binary: true });
      } catch (e) { console.warn(`${slot}: skipped (${e.message.slice(0, 80)}); run again later`); continue; }
    }
    const img = sharp(buf).rotate();
    const meta = await img.metadata();
    if (!have) for (const w of [960, 1920]) {
      const r = img.clone().resize({ width: Math.min(w, meta.width) });
      await r.clone().avif({ quality: 50, effort: 5 }).toFile(path.join(outDir, `${slot}-${w}.avif`));
      await r.clone().webp({ quality: 74 }).toFile(path.join(outDir, `${slot}-${w}.webp`));
    }
    const small = await img.clone().resize(24).blur(1.2).jpeg({ quality: 40 }).toBuffer();
    manifest[slot] = {
      title, src: `/photos/${slot}`, width: meta.width, height: meta.height, alt, focus,
      author: c.author, licence: c.licence, licenceUrl: c.licenceUrl, source: c.source,
      attributionRequired: c.attributionRequired, lqip: `data:image/jpeg;base64,${small.toString('base64')}`,
    };
    console.log(`${slot}: ${title} (${c.licence}, ${c.author})`);
    await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 1));
  }
  await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 1));
}

const cmd = process.argv[2];
if (cmd === 'search') await cmdSearch();
else if (cmd === 'fetch') await cmdFetch();
else if (cmd === 'sheets') await cmdSheets();
else console.log('usage: NODE_USE_ENV_PROXY=1 node scripts/fetch-commons.mjs search | sheets | fetch [--force]');
