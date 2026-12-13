#!/usr/bin/env node
// Stock photos and short video loops from Pixabay, downloaded into the repo (never hotlinked).
//
// Needs PIXABAY_API_KEY in the environment. Behind an HTTPS proxy run with NODE_USE_ENV_PROXY=1.
//
// Step 1, find candidates:   node scripts/fetch-pixabay.mjs search
//   Writes media/pixabay/candidates.json and one contact sheet per query
//   (media/pixabay/sheet-<query>.jpg for photos, sheet-<query>-video.jpg for video posters).
// Step 2, look at the sheets and list the chosen items in media/pixabay/picks.json:
//   { "pillar-in": { "id": 12345, "type": "photo", "alt": "..." },
//     "hero-retreats": { "id": 67890, "type": "video", "alt": "..." } }
//   (key = the image slot used by the site; optional "focus" = CSS object-position, and for videos
//   "start"/"dur" in seconds to choose the loop, "maxWidth", "crf", "hflip": true, "grade": an ffmpeg filter such as eq=gamma=0.85)
// Step 3, fetch and convert:  node scripts/fetch-pixabay.mjs fetch [--force]
//   Photos -> public/photos/<slot>-{960,1920}.{avif,webp}, recorded in src/data/photos.json
//   Videos -> public/media/<slot>.{mp4,webm} + poster, recorded in src/data/media.json
//   (videos need ffmpeg on PATH, or FFMPEG=/path/to/ffmpeg; trimmed to 6-10 s, muted, max 1080p)
//
// Licence: Pixabay Content License (free for commercial use, no attribution required). We still
// record the author and source page, and show them on /credits/.
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const KEY = process.env.PIXABAY_API_KEY;
if (!KEY) {
  console.log('PIXABAY_API_KEY is not set. Add it to the environment (restart the session if it was just saved), then run again.');
  process.exit(0);
}
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIR = path.join(ROOT, 'media/pixabay');
const LICENCE = 'Pixabay Content License', LICENCE_URL = 'https://pixabay.com/service/license-summary/';
const FFMPEG = process.env.FFMPEG || 'ffmpeg';

// Queries lean towards Western Ghats material (basalt, monsoon green, mist) and generic close-ups.
// `search` with extra arguments runs only those queries; results are merged into candidates.json.
export const QUERIES = [
  'western ghats', 'maharashtra monsoon', 'sahyadri', 'waterfall india monsoon', 'misty plateau',
  'mist mountains india', 'clouds moving mountains', 'monsoon rain leaves', 'rain drops leaf', 'forest stream india',
  'ayurveda oil massage', 'ayurveda oil', 'chai cup', 'indian thali', 'campfire', 'tent interior lantern',
  'glamping tent', 'rappelling', 'rock climbing hands', 'meditation outdoors india', 'meditation silhouette',
  'candle flame dark', 'diya lamp', 'incense smoke', 'rice planting india', 'hiking boots trail', 'hikers ridge india',
  'kayak lake mist', 'yoga at dawn', 'singing bowl', 'basalt cliff', 'lake mist sunrise india',
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const slug = (q) => q.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
let last = 0;
async function get(url, { binary = false } = {}) {
  for (let i = 0; i < 5; i++) {
    const wait = 700 - (Date.now() - last); if (wait > 0) await sleep(wait); // Pixabay allows 100 requests a minute
    last = Date.now();
    const r = await fetch(url);
    if (r.status === 429 || r.status >= 500) { await sleep(5000 * (i + 1)); continue; }
    if (!r.ok) throw new Error(`${r.status} ${url.replace(KEY, '***')}`);
    return binary ? Buffer.from(await r.arrayBuffer()) : r.json();
  }
  throw new Error('gave up: ' + url.replace(KEY, '***'));
}
const api = (kind, q, extra = {}) => `https://pixabay.com/api/${kind === 'video' ? 'videos/' : ''}?${new URLSearchParams({ key: KEY, q, safesearch: 'true', per_page: '20', order: 'popular', ...extra })}`;

async function sheet(name, items) {
  const tiles = [];
  for (const [i, it] of items.entries()) {
    try {
      const buf = await get(it.preview, { binary: true });
      const tile = await sharp(buf).resize(330, 220, { fit: 'cover' }).jpeg({ quality: 70 }).toBuffer();
      const label = Buffer.from(`<svg width="330" height="220"><rect width="${String(it.id).length * 9 + 14}" height="24" fill="#000" opacity=".7"/><text x="7" y="17" font-size="14" fill="#fff" font-family="sans-serif">${it.id}</text></svg>`);
      tiles.push({ input: await sharp(tile).composite([{ input: label }]).toBuffer(), left: (i % 4) * 334, top: Math.floor(i / 4) * 224 });
    } catch (e) { console.warn('  preview failed', it.id, e.message); }
  }
  if (!tiles.length) return;
  await sharp({ create: { width: 4 * 334, height: Math.ceil(items.length / 4) * 224, channels: 3, background: '#111' } })
    .composite(tiles).jpeg({ quality: 75 }).toFile(path.join(DIR, `sheet-${name}.jpg`));
}

async function cmdSearch() {
  await fs.mkdir(DIR, { recursive: true });
  const out = JSON.parse(await fs.readFile(path.join(DIR, 'candidates.json'), 'utf8').catch(() => '{}'));
  const queries = process.argv.slice(3).length ? process.argv.slice(3) : QUERIES;
  for (const q of queries) {
    const p = await get(api('photo', q, { image_type: 'photo', min_width: '1800', orientation: 'horizontal' }));
    const photos = (p.hits || []).map((h) => ({
      id: h.id, type: 'photo', page: h.pageURL, author: h.user, tags: h.tags, width: h.imageWidth, height: h.imageHeight,
      preview: h.webformatURL, url: h.fullHDURL || h.largeImageURL || h.webformatURL,
    })).slice(0, 12);
    const v = await get(api('video', q, { video_type: 'film', min_width: '1280' }));
    const videos = (v.hits || []).filter((h) => h.duration >= 6).map((h) => {
      const pick = ['large', 'medium', 'small'].map((k) => h.videos[k]).find((x) => x?.url && x.width <= 1920 && x.height <= 1080) || h.videos.medium;
      return { id: h.id, type: 'video', page: h.pageURL, author: h.user, tags: h.tags, duration: h.duration, width: pick.width, height: pick.height, url: pick.url, preview: pick.thumbnail || h.videos.tiny?.thumbnail };
    }).filter((x) => x.preview).slice(0, 8);
    out[slug(q)] = { query: q, photos, videos };
    console.log(`${q}: ${photos.length} photos, ${videos.length} videos`);
    await sheet(slug(q), photos);
    await sheet(`${slug(q)}-video`, videos);
    await fs.writeFile(path.join(DIR, 'candidates.json'), JSON.stringify(out, null, 1));
  }
  await fs.writeFile(path.join(DIR, 'candidates.json'), JSON.stringify(out, null, 1));
}

function hasFfmpeg() { try { execFileSync(FFMPEG, ['-version'], { stdio: 'ignore' }); return true; } catch { return false; } }

async function cmdFetch() {
  const picks = JSON.parse(await fs.readFile(path.join(DIR, 'picks.json'), 'utf8'));
  const cands = JSON.parse(await fs.readFile(path.join(DIR, 'candidates.json'), 'utf8'));
  const all = new Map(Object.values(cands).flatMap((c) => [...c.photos, ...c.videos]).map((x) => [`${x.type}:${x.id}`, x]));
  const photoDir = path.join(ROOT, 'public/photos'), mediaDir = path.join(ROOT, 'public/media');
  await fs.mkdir(photoDir, { recursive: true }); await fs.mkdir(mediaDir, { recursive: true });
  const photosPath = path.join(ROOT, 'src/data/photos.json'), mediaPath = path.join(ROOT, 'src/data/media.json');
  const photos = JSON.parse(await fs.readFile(photosPath, 'utf8').catch(() => '{}'));
  const media = JSON.parse(await fs.readFile(mediaPath, 'utf8').catch(() => '{}'));
  const ff = hasFfmpeg();
  for (const [slot, pick] of Object.entries(picks)) {
    const c = all.get(`${pick.type}:${pick.id}`);
    if (!c) { console.warn(`${slot}: ${pick.type} ${pick.id} not in candidates`); continue; }
    const credit = { author: c.author, licence: LICENCE, licenceUrl: LICENCE_URL, source: c.page, attributionRequired: false, provider: 'Pixabay' };
    if (c.type === 'photo') {
      if (photos[slot]?.title === `Pixabay ${c.id}` && !process.argv.includes('--force')) { console.log(`${slot}: up to date`); continue; }
      const buf = await get(c.url, { binary: true });
      const img = sharp(buf).rotate(); const meta = await img.metadata();
      for (const w of [960, 1920]) {
        const r = img.clone().resize({ width: Math.min(w, meta.width) });
        await r.clone().avif({ quality: 50, effort: 5 }).toFile(path.join(photoDir, `${slot}-${w}.avif`));
        await r.clone().webp({ quality: 74 }).toFile(path.join(photoDir, `${slot}-${w}.webp`));
      }
      const small = await img.clone().resize(24).blur(1.2).jpeg({ quality: 40 }).toBuffer();
      const w = Math.min(1920, meta.width), h = Math.round(meta.height * w / meta.width);
      photos[slot] = { title: `Pixabay ${c.id}`, src: `/photos/${slot}`, width: w, height: h, alt: pick.alt || '', focus: pick.focus || 'center', ...credit, lqip: `data:image/jpeg;base64,${small.toString('base64')}` };
      if (media[slot]?.ai) { // the photo replaces an AI still: drop it so /credits/ stops listing it
        for (const ext of ['avif', 'webp', 'jpg']) await fs.unlink(path.join(mediaDir, `${slot}.${ext}`)).catch(() => {});
        delete media[slot];
      }
      console.log(`${slot}: photo ${c.id} by ${c.author}`);
    } else {
      if (!ff) { console.warn(`${slot}: ffmpeg not found, video skipped`); continue; }
      if (media[slot]?.pixabay === c.id && !process.argv.includes('--force')) { console.log(`${slot}: up to date`); continue; }
      const raw = path.join(DIR, `_${c.id}.mp4`);
      await fs.writeFile(raw, await get(c.url, { binary: true }));
      // A 6-10 s loop that cross-fades its last second into its first, so the cut is invisible.
      // picks.json may set "start" and "dur" (seconds) per video; "maxWidth" overrides the 1280 px cap.
      const F = 1;
      const start = pick.start ?? Math.max(0, Math.min(2, c.duration - 9));
      const dur = Math.min(10, Math.max(6, pick.dur ?? Math.min(10, c.duration - start - F)));
      const vf = `trim=0:${dur + F},setpts=PTS-STARTPTS,scale='min(${pick.maxWidth || 1280},iw)':-2,fps=25${pick.hflip ? ',hflip' : ''}${pick.grade ? ',' + pick.grade : ''},split[a][b];`
        + `[a]trim=${F}:${dur + F},setpts=PTS-STARTPTS[m];[b]trim=0:${F},setpts=PTS-STARTPTS[h];`
        + `[m][h]xfade=transition=fade:duration=${F}:offset=${dur - F},format=yuv420p`;
      const base = path.join(mediaDir, slot);
      const input = ['-y', '-ss', String(start), '-t', String(dur + F + 0.5), '-i', raw, '-an', '-filter_complex', vf];
      execFileSync(FFMPEG, [...input, '-c:v', 'libx264', '-preset', 'slow', '-crf', String(pick.crf || 27), '-profile:v', 'high', '-movflags', '+faststart', base + '.mp4'], { stdio: 'ignore' });
      try { execFileSync(FFMPEG, [...input, '-c:v', 'libvpx-vp9', '-crf', String((pick.crf || 27) + 11), '-b:v', '0', '-row-mt', '1', base + '.webm'], { stdio: 'ignore' }); } catch { console.warn('  webm encode failed; mp4 only'); }
      // Poster = first frame of the loop, so the switch from still to motion is seamless.
      execFileSync(FFMPEG, ['-y', '-i', base + '.mp4', '-frames:v', '1', base + '-poster.png'], { stdio: 'ignore' });
      await sharp(base + '-poster.png').webp({ quality: 72 }).toFile(base + '-poster.webp');
      const pm = await sharp(base + '-poster.png').metadata();
      const lqip = await sharp(base + '-poster.png').resize(24).blur(1.2).jpeg({ quality: 40 }).toBuffer();
      await fs.unlink(base + '-poster.png'); await fs.unlink(raw);
      for (const ext of ['avif', 'webp', 'jpg']) await fs.unlink(path.join(mediaDir, `${slot}.${ext}`)).catch(() => {}); // the AI still it replaces
      const webm = await fs.access(base + '.webm').then(() => true, () => false);
      media[slot] = { video: `/media/${slot}.mp4`, ...(webm ? { webm: `/media/${slot}.webm` } : {}), poster: `/media/${slot}-poster.webp`, w: pm.width, h: pm.height, alt: pick.alt || '', focus: pick.focus || 'center', ai: false, pixabay: c.id, ...credit, lqip: `data:image/jpeg;base64,${lqip.toString('base64')}` };
      console.log(`${slot}: video ${c.id} by ${c.author} (${dur} s)`);
    }
    await fs.writeFile(photosPath, JSON.stringify(photos, null, 1));
    await fs.writeFile(mediaPath, JSON.stringify(media, null, 2));
  }
}

const cmd = process.argv[2];
if (cmd === 'search') await cmdSearch();
else if (cmd === 'fetch') await cmdFetch();
else console.log('usage: NODE_USE_ENV_PROXY=1 node scripts/fetch-pixabay.mjs search | fetch [--force]');
