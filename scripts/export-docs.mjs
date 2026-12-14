#!/usr/bin/env node
// Export the published project documents to static files under the secret path
// /x/<token>/ (public/x/<token>/ in this repo), and write src/data/shared-docs.json,
// which the list page at src/pages/x/<token>/index.astro reads for sizes and dates.
//
//   node scripts/export-docs.mjs import <doc-key> <saved-file>   store one Claude Docs export
//   node scripts/export-docs.mjs [all|docs|pages|deck|sheets]     build (default: all)
//
// Inputs (planning/ is never deployed):
//   docs    planning/exports/docs/<key>.html + <key>.pdf  (Claude Docs export, stored with `import`)
//   pages   planning/sources/<name>.html                   (live HTML artifacts; pull with read_file)
//   deck    planning/deck/                                 (deck.json, deck.css, slides/*.html)
//   sheets  planning/exports/sheets/<key>.json             (readCells + readCellFormats of each sheet)
// The manual MCP steps are in CLAUDE.md, "Shared documents: re-export after every document change".
// Needs: sharp (devDependency), Playwright (global), python3 with pypdf, pillow and openpyxl.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TOKEN = 'dvy24z37ezfd';
const BASE = `/x/${TOKEN}/`;
const SITE = 'https://anapana.gozaika.in';
const OUT = path.join(ROOT, 'public', 'x', TOKEN);
const IN = path.join(ROOT, 'planning', 'exports');
const MANIFEST = path.join(ROOT, 'src', 'data', 'shared-docs.json');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'bhuma-export-'));
const TODAY = new Date().toISOString().slice(0, 10);

// Every shared document. `claude` = the 22-character id in its claude.ai link; `ids` = other ids
// (slugs) that may appear in links to it. Links between documents are rewritten to the local copies.
const DOCS = {
  'business-plan': { kind: 'doc', claude: 'Me9VJ2CBPU2HgsGCPAfzkH', ids: ['a7268603-ad95-446f-a4b8-085ecd754c52'], file: 'bhuma-business-plan' },
  'roadmap': { kind: 'doc', claude: 'EngsM6kP24UFEhoe5XPSNm', ids: ['6fa7d77f-34f0-4573-b52e-93c80e226f82'], file: 'bhuma-launch-roadmap' },
  'catalogue': { kind: 'doc', claude: 'U8kZsYHagAKGWpKJYvrDWe', ids: ['dbbbcc96-88b3-4a58-a44d-832933375cff'], file: 'bhuma-product-catalogue' },
  'app-spec': { kind: 'doc', claude: 'P2WhHGgopfdNXWNCyY7fai', ids: ['b25f181b-8fa1-4674-8cd1-78104d6f861b'], file: 'bhuma-app-specification' },
  'website-spec': { kind: 'doc', claude: 'DSqvt2qnvAnDZCHhgYTdpj', ids: ['64c96966-22f1-42da-97dc-96fb555de140'], file: 'bhuma-website-specification' },
  'counsel-questions': { kind: 'doc', claude: 'X9Hf8fFagtdon6hUW1rerT', ids: ['f41a601f-4c18-44f0-ae11-4b6ec80611f0'], file: 'bhuma-questions-for-lawyer-and-accountant' },
  'friction-permissions': { kind: 'doc', claude: 'EoRkzXd6faWAvygk6A9BQo', ids: ['6fc24621-f2b2-4c58-ba30-1fea681db7fc'], file: 'bhuma-friction-dossier-1-permissions' },
  'friction-market': { kind: 'doc', claude: 'SD1eVgaHXEdTK8SmikCL8k', ids: ['cc21ca46-2b1f-4a79-aa16-22239ebaeff5'], file: 'bhuma-friction-dossier-2-market-and-name' },
  'name-memo': { kind: 'doc', claude: 'GjuEqn2es6PkVhAvbr53M3', ids: ['7f7682ed-fe74-4506-826b-af169301fc82'], file: 'bhuma-decision-memo-on-the-name' },
  'sahyadri-revaluation': { kind: 'doc', claude: '9r3wiUvqEq3z9JcNVTqRK4', ids: ['47a25e30-3956-45ca-8f1c-d55a35cbffd7'], file: 'bhuma-sahyadri-re-evaluation' },
  'positioning-review': { kind: 'doc', claude: 'V8GrXGUQvtwMZu14zVuUuq', ids: ['e3c3dbf0-5cf4-43f9-bac5-00f024245404'], file: 'bhuma-positioning-review' },
  'catalogue-scoring': { kind: 'doc', claude: 'JfUMZm5FzAFzKGWgQ7tUci', ids: ['8f0a7a73-d69c-43df-acad-c2d65f27abdb'], file: 'bhuma-catalogue-scoring' },
  'name-shortlist': { kind: 'doc', claude: 'E19qAJAjLXffCoARwju94u', ids: ['694c3e95-fd14-42e9-8a76-d4e96e3db702'], file: 'bhuma-name-shortlist' },
  'venture-review': { kind: 'doc', claude: 'KB16fpKEYdGHwGH9m9WYMK', ids: ['9329fe6a-d463-44a9-ac02-4b7641f30f7e'], file: 'bhuma-venture-review' },
  'business-idea': { kind: 'page', claude: 'SPXbSrq4urZFnrX44UucNW', ids: ['cd99af00-3253-4101-ba8a-b71fd2a17b3b'], src: 'planning/sources/business-idea.html' },
  'model-walkthrough': { kind: 'page', claude: '4hFW2xDKeL3zNvNoMJcLmo', ids: ['1dea1a63-743a-4d36-92dc-8d0b15eabcda'], src: 'planning/sources/model-walkthrough.html' },
  'brand-kit': { kind: 'page', claude: 'DWbSFXuDfo2SecA4ujHA8X', ids: ['654f746d-3111-4cfa-9763-e5498ce945d8'], src: 'planning/sources/brand-kit.html' },
  'investor-deck': { kind: 'deck', claude: 'EtFG1LmYUQC916DtZW8NRr', ids: ['706e85a8-5023-4464-bf68-6c5e82f7e93d'], src: 'planning/deck', file: 'bhuma-investor-deck' },
  'financial-model': { kind: 'sheet', claude: '81SCyndpY4GnY76TDiTABV', ids: ['38bf8133-fe7a-459a-a849-bbc4ebbd5ac4'], src: 'planning/exports/sheets/financial-model.json', file: 'bhuma-financial-model' },
  'geography-scorecard': { kind: 'sheet', claude: '8LsbtrSKbyZT9DAmNRr99o', ids: ['3b76495f-0f21-48ff-af3e-cd47046a41e6'], src: 'planning/exports/sheets/geography-scorecard.json', file: 'bhuma-geography-scorecard' },
};
const ID_TO_KEY = new Map();
for (const [k, d] of Object.entries(DOCS)) for (const id of [d.claude, ...d.ids]) ID_TO_KEY.set(id, k);
ID_TO_KEY.set('CWtrgL273bWwTiZ62Ans6L', '/'); // website preview -> the website itself

const warnings = [];
const warn = (m) => { warnings.push(m); console.warn('  ! ' + m); };

// ---------- helpers ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const unesc = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const text = (html) => unesc(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const day = (iso, long = false) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${(long ? LONG : MONTHS)[m - 1]} ${y}`; };
const kb = (n) => (n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
function freshDir(dir) {
  if (!dir.startsWith(OUT + path.sep)) throw new Error('refusing to clear ' + dir);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}
const readJSON = (p, d = null) => (fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : d);
function py(script, args) {
  return execFileSync('python3', [path.join(ROOT, 'scripts', 'export', script), ...args], { encoding: 'utf8', maxBuffer: 64 << 20 });
}
function playwright() {
  const req = createRequire(import.meta.url);
  try { return req('playwright'); } catch {
    const g = execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim();
    return req(path.join(g, 'playwright'));
  }
}
async function launch() {
  const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
  return playwright().chromium.launch(proxy ? { proxy: { server: proxy, bypass: 'localhost,127.0.0.1' } } : {});
}

// claude.ai artifact links -> the local copy (relative to a page at /x/<token>/<key>/)
const CLAUDE_LINK = /https:\/\/(?:preview\.)?claude\.ai\/(?:code\/)?artifact\/(?:[^"'\s#?/<>]*-)?([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[A-Za-z0-9]{22})(?:[?#][^"'\s<>]*)?(?=["'\s<>)]|$)/g;
function rewriteClaudeLinks(html, where) {
  return html.replace(CLAUDE_LINK, (m, id) => {
    const k = ID_TO_KEY.get(id);
    if (!k) { warn(`${where}: link to an unknown claude.ai artifact left as is: ${m}`); return m; }
    return k === '/' ? '/' : `../${k}/`;
  });
}

// ---------- page template ----------
const BACK = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
function page({ title, body, downloads = [], footer = '', mainClass = 'doc' }) {
  const dl = downloads.map((d) => `<a class="btn" href="${esc(d.href)}" download>${esc(d.label)} <small>${kb(d.bytes)}</small></a>`).join('');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="#F7F6F1">
<title>${esc(title)} · Bhuma</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/anek-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../assets/doc.css">
</head>
<body>
<header class="dh" data-pagefind-ignore><a class="back" href="../">${BACK}Bhuma documents</a><div class="dl">${dl}</div></header>
<main class="${mainClass}">
${body}
</main>
<footer class="df" data-pagefind-ignore>${footer}<div class="om" lang="sa">सर्वे भवन्तु सुखिनः</div></footer>
</body>
</html>
`;
}
const exportedNote = (what, date, extra = '') => `<p>A copy of the ${what}, exported on ${day(date, true)}.${extra ? ' ' + extra : ''}</p>`;

// ---------- import: store one Claude Docs export ----------
function importExport(key, file) {
  if (!DOCS[key] || DOCS[key].kind !== 'doc') throw new Error(`unknown doc key ${key}; one of ${Object.keys(DOCS).filter((k) => DOCS[k].kind === 'doc').join(', ')}`);
  fs.mkdirSync(path.join(IN, 'docs'), { recursive: true });
  const buf = fs.readFileSync(file);
  if (buf.subarray(0, 5).toString() === '%PDF-') {
    fs.writeFileSync(path.join(IN, 'docs', `${key}.pdf`), buf);
    console.log(`stored planning/exports/docs/${key}.pdf (${kb(buf.length)})`);
    return;
  }
  let j = JSON.parse(buf.toString('utf8'));
  if (Array.isArray(j)) j = JSON.parse(j.filter((x) => x.type === 'text').map((x) => x.text).find((t) => t.includes('bytes_b64')));
  if (j.data?.format !== 'html') throw new Error('expected an html export (format "html") or a PDF file');
  const html = Buffer.from(j.data.bytes_b64, 'base64').toString('utf8');
  fs.writeFileSync(path.join(IN, 'docs', `${key}.html`), html);
  fs.writeFileSync(path.join(IN, 'docs', `${key}.meta.json`), JSON.stringify({ rev: j.rev, name: j.data.name, exportedAt: TODAY }, null, 2) + '\n');
  console.log(`stored planning/exports/docs/${key}.html (rev ${j.rev}, ${kb(html.length)})`);
}

// ---------- docs (Claude Docs) ----------
async function buildDoc(key) {
  const d = DOCS[key];
  const src = path.join(IN, 'docs', `${key}.html`);
  if (!fs.existsSync(src)) { warn(`${key}: no export at planning/exports/docs/${key}.html, skipped`); return null; }
  const meta = readJSON(path.join(IN, 'docs', `${key}.meta.json`), { exportedAt: TODAY });
  const dir = path.join(OUT, key);
  freshDir(dir);
  let html = fs.readFileSync(src, 'utf8');
  const downloads = [];

  // figures: the HTML export leaves charts and diagrams empty; the PDF export carries them as images
  let figs = [];
  const pdf = path.join(IN, 'docs', `${key}.pdf`);
  if (fs.existsSync(pdf)) {
    const tmp = path.join(TMP, key);
    fs.rmSync(tmp, { recursive: true, force: true });
    figs = JSON.parse(py('pdf-figures.py', [pdf, tmp]));
    const pdfName = `${d.file}.pdf`;
    fs.copyFileSync(pdf, path.join(dir, pdfName));
    downloads.push({ label: 'PDF', href: pdfName, bytes: fs.statSync(pdf).size });
  } else warn(`${key}: no PDF export, so no PDF download and no figure images`);
  const used = new Set();
  let figN = 0, figOk = 0;
  const figJobs = [];
  html = html.replace(/<figure[^>]*>([\s\S]*?)<\/figure>/g, (m, inner) => {
    figN++;
    const cap = (inner.match(/<figcaption>([\s\S]*?)<\/figcaption>/) || [])[1] || '';
    const want = text(cap).slice(0, 24).toLowerCase();
    let i = figs.findIndex((f, j) => !used.has(j) && want && f.text.toLowerCase().includes(want));
    if (i < 0 && figs.length) i = figs.findIndex((f, j) => !used.has(j)); // fall back to page order
    if (i < 0) {
      warn(`${key}: figure "${text(cap)}" has no image; marked "chart in the live version"`);
      return `<figure class="missing"><p>Chart in the live version of this document.</p><figcaption>${cap}</figcaption></figure>`;
    }
    used.add(i);
    figOk++;
    const f = figs[i], name = `fig-${figOk}.webp`;
    figJobs.push(sharp(f.file).webp({ lossless: true, effort: 5 }).toFile(path.join(dir, name)));
    return `<figure><a href="${name}"><img src="${name}" width="${f.width}" height="${f.height}" alt="${esc(text(cap))}" loading="lazy" decoding="async"></a><figcaption>${cap}</figcaption></figure>`;
  });
  await Promise.all(figJobs);
  if (figs.length > figOk) warn(`${key}: ${figs.length - figOk} image(s) in the PDF were not placed`);

  // atoms: mentions (opaque user ids) dropped, dates readable, dropdown values as chips
  html = html.replace(/\s*<span data-atom="mention"[^>]*>[^<]*<\/span>/g, '');
  html = html.replace(/<time data-atom="date" datetime="(\d{4}-\d{2}-\d{2})">[^<]*<\/time>/g, (m, iso) => `<time datetime="${iso}">${day(iso)}</time>`);
  html = html.replace(/<span data-atom="enum"[^>]*>([^<]*)<\/span>/g, '<span class="chip">$1</span>');
  html = html.replace(/ ·\s*(?=<\/p>)/g, '');
  // byline: the paragraph right after the title that holds only the as-of date
  html = html.replace(/(<\/h1>\s*)<p>\s*<time datetime="(\d{4}-\d{2}-\d{2})">[^<]*<\/time>\s*<\/p>/, (m, h, iso) => `${h}<p class="byline">As of <time datetime="${iso}">${day(iso, true)}</time></p>`);
  // task lists
  html = html.replace(/<li data-checked="(true|false)">(\s*<p>)?\s*<input type="checkbox" disabled>/g, (m, c, p) => `<li class="task">${p || ''}<input type="checkbox" disabled${c === 'true' ? ' checked' : ''} aria-label="${c === 'true' ? 'Done' : 'Not done'}">`);
  html = html.replace(/<li data-checked="(true|false)">/g, '<li>');
  // links
  html = rewriteClaudeLinks(html, key);
  // bare URLs in text (source lists written as plain URLs) become links
  let inA = false;
  html = html.split(/(<[^>]+>)/).map((part) => {
    if (part.startsWith('<')) { if (/^<a[\s>]/i.test(part)) inA = true; else if (/^<\/a>/i.test(part)) inA = false; return part; }
    return inA ? part : part.replace(/https?:\/\/[^\s<>"']+[^\s<>"'.,;:)\]]/g, (u) => `<a href="${u}">${u}</a>`);
  }).join('');
  html = html.replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"');
  // tables scroll sideways on phones
  html = html.replace(/<table>/g, '<div class="tw"><table>').replace(/<\/table>/g, '</table></div>');
  // contents from the h2s
  const toc = [];
  let n = 0;
  html = html.replace(/<h2(?: id="([^"]*)")?>([\s\S]*?)<\/h2>/g, (m, id, inner) => {
    id = id || `s${++n}`;
    toc.push(`<li><a href="#${id}">${inner.replace(/<[^>]+>/g, '')}</a></li>`);
    return `<h2 id="${id}">${inner}</h2>`;
  });
  const title = text((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || key);
  if (toc.length > 3) {
    const nav = `<details class="toc" data-pagefind-ignore><summary>Contents</summary><ol>${toc.join('')}</ol></details>`;
    html = /<p class="byline">[\s\S]*?<\/p>/.test(html) ? html.replace(/(<p class="byline">[\s\S]*?<\/p>)/, `$1\n${nav}`) : html.replace(/(<\/h1>)/, `$1\n${nav}`);
  }
  const out = page({ title, body: html, downloads, footer: exportedNote('live document', meta.exportedAt, 'The live version may be newer.') });
  fs.writeFileSync(path.join(dir, 'index.html'), out);
  return { exportedAt: meta.exportedAt, source: meta.rev != null ? `rev ${meta.rev}` : undefined, figures: `${figOk}/${figN}`, files: downloads.map(({ label, href, bytes }) => ({ label, href: BASE + key + '/' + href, bytes })) };
}

// ---------- HTML artifacts (pages) ----------
function buildPage(key) {
  const d = DOCS[key];
  const src = path.join(ROOT, d.src);
  let html = fs.readFileSync(src, 'utf8');
  const dir = path.join(OUT, key);
  freshDir(dir);
  html = rewriteClaudeLinks(html, key);
  const headTags = '<meta name="robots" content="noindex, nofollow, noarchive">\n<meta name="referrer" content="no-referrer">';
  html = /<meta charset[^>]*>/i.test(html) ? html.replace(/(<meta charset[^>]*>)/i, `$1\n${headTags}`) : html.replace(/<head[^>]*>/i, (m) => `${m}\n${headTags}`);
  if (/claude\.ai|window\.claude|anthropic/i.test(html)) warn(`${key}: still mentions claude.ai or window.claude after rewriting; check it works standalone`);
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  return { exportedAt: TODAY, source: path.relative(ROOT, src), files: [] };
}

// ---------- investor deck ----------
const DECK_BASE_CSS = `
@page { size: 1920px 1080px; margin: 0; }
html, body { margin: 0; padding: 0; background: #000; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { counter-reset: page; }
section { width: 1920px; height: 1080px; box-sizing: border-box; position: relative; overflow: hidden; break-after: page; }
section div { position: relative; }
h1, h2, h3, p { margin: 0; }
h1 { font-size: 96px; font-weight: 600; } h2 { font-size: 64px; font-weight: 600; } h3 { font-size: 44px; font-weight: 600; } p { font-size: 32px; font-weight: 400; }
aside { display: none !important; }
table { border-collapse: collapse; }
th, td { padding: .35em .6em; border-bottom: 1px solid color-mix(in srgb, currentColor 22%, transparent); }
*, *::before, *::after { animation: none !important; transition: none !important; }
`;
async function buildDeck(key) {
  const d = DOCS[key];
  const src = path.join(ROOT, d.src);
  const deck = readJSON(path.join(src, 'deck.json'));
  const css = (deck.format?.shared || ['project/deck.css']).map((p) => fs.readFileSync(path.join(src, p.replace(/^project\//, '')), 'utf8')).join('\n');
  const fonts = Object.values(deck.faces || {}).map((f) => `<link rel="stylesheet" href="${esc(f.href)}">`).join('\n');
  const slides = [];
  for (const id of deck.order) {
    const h = fs.readFileSync(path.join(src, 'slides', `${id}.html`), 'utf8');
    if (/<section[^>]*\shidden[\s>]/.test(h)) continue;
    const notes = text((h.match(/<aside[^>]*>([\s\S]*?)<\/aside>/) || [])[1] || '');
    const eyebrow = text((h.match(/<p class="eyebrow[^"]*"[^>]*>([\s\S]*?)<\/p>/) || [])[1] || '');
    const head = text((h.match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/) || [])[1] || '');
    // the words on the slide (the pictures carry none): visually hidden, for screen readers and the /x search
    const words = text(h.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<aside[\s\S]*?<\/aside>/g, ' ').replace(/<(?:td|th|p|h\d|div|li)[\s>]/g, (m) => ' ' + m));
    slides.push({ id, html: h, notes, words, title: [head, eyebrow && eyebrow !== head ? eyebrow.charAt(0) + eyebrow.slice(1).toLowerCase() : ''].filter(Boolean).join(' · ') });
  }
  const doc = `<!doctype html><html><head><meta charset="utf-8">${fonts}<style>${DECK_BASE_CSS}</style><style>${css}</style></head><body>${slides.map((s) => s.html).join('\n')}</body></html>`;
  const dir = path.join(OUT, key);
  freshDir(dir);
  fs.mkdirSync(path.join(dir, 'slides'));
  const browser = await launch();
  try {
    const pg = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
    const errors = [];
    pg.on('requestfailed', (r) => errors.push(`request failed: ${r.url()}`));
    pg.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await pg.setContent(doc, { waitUntil: 'networkidle' });
    await pg.evaluate(() => document.fonts.ready);
    const loaded = await pg.evaluate(() => [...new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/"/g, '')))]);
    for (const f of Object.values(deck.faces || {})) if (!loaded.includes(f.family)) warn(`deck: font ${f.family} did not load; slides use a fallback`);
    errors.forEach((e) => warn('deck: ' + e));
    const sections = await pg.$$('section');
    for (let i = 0; i < sections.length; i++) {
      const png = await sections[i].screenshot({ type: 'png' });
      const nn = String(i + 1).padStart(2, '0');
      await sharp(png).webp({ quality: 84 }).toFile(path.join(dir, 'slides', `${nn}.webp`));
      await sharp(png).resize(960).webp({ quality: 80 }).toFile(path.join(dir, 'slides', `${nn}-960.webp`));
    }
    await pg.emulateMedia({ media: 'screen' });
    await pg.pdf({ path: path.join(dir, `${d.file}.pdf`), width: '1920px', height: '1080px', printBackground: true, preferCSSPageSize: true });
  } finally { await browser.close(); }
  const pdfBytes = fs.statSync(path.join(dir, `${d.file}.pdf`)).size;
  const items = slides.map((s, i) => {
    const nn = String(i + 1).padStart(2, '0');
    return `<li id="slide-${i + 1}"><a href="slides/${nn}.webp"><img src="slides/${nn}-960.webp" srcset="slides/${nn}-960.webp 960w, slides/${nn}.webp 1920w" sizes="(min-width: 1160px) 1080px, calc(100vw - 40px)" width="1920" height="1080" alt="Slide ${i + 1}: ${esc(s.title)}"${i > 1 ? ' loading="lazy"' : ''} decoding="async"></a>
<div class="meta"><span>${i + 1} / ${slides.length}</span><span>${esc(s.title)}</span></div>${s.words ? `\n<div class="vh">${esc(s.words)}</div>` : ''}${s.notes ? `\n<details><summary>Speaker notes</summary><p>${esc(s.notes)}</p></details>` : ''}</li>`;
  }).join('\n');
  const body = `<h1>${esc(deck.title || 'Investor deck')}</h1>
<p class="byline">${slides.length} slides. Tap a slide to open it full size; the PDF has every slide as a page.</p>
<ol class="slides">
${items}
</ol>`;
  fs.writeFileSync(path.join(dir, 'index.html'), page({ title: deck.title || 'Investor deck', body, mainClass: 'doc deck', downloads: [{ label: 'PDF', href: `${d.file}.pdf`, bytes: pdfBytes }], footer: exportedNote('investor deck', TODAY, 'Each slide is a picture of the live deck.') }));
  return { exportedAt: TODAY, source: `${slides.length} slides`, files: [{ label: 'PDF', href: `${BASE}${key}/${d.file}.pdf`, bytes: pdfBytes }] };
}

// ---------- sheets ----------
const colNum = (s) => [...s].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0);
function cellsOf(range) {
  const [a, b = a] = range.split(':');
  const pa = a.match(/([A-Z]+)(\d+)/), pb = b.match(/([A-Z]+)(\d+)/);
  const out = [];
  for (let r = +pa[2]; r <= +pb[2]; r++) for (let c = colNum(pa[1]); c <= colNum(pb[1]); c++) out.push(`${r}:${c}`);
  return out;
}
function cellValue(v) {
  if (v && typeof v === 'object' && 'formula' in v) return cellValue(v.value);
  if (v && typeof v === 'object') {
    if ('number' in v) return v.number;
    if ('markdown' in v) return v.markdown.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*\*|~~|<\/?u>|\*/g, '');
    if ('date' in v) return day(v.date);
    if ('error' in v) return v.error;
    if ('name' in v) return v.name;
    return '';
  }
  if (typeof v === 'string' && v.startsWith("'")) return v.slice(1);
  return v;
}
function fmtNum(v, pat) {
  const minus = (s) => s.replace(/^-/, '−');
  if (!pat) return minus(String(Number(v.toPrecision(12))));
  const pct = pat.endsWith('%');
  const x = pct ? v * 100 : v;
  const dec = (pat.split('.')[1] || '').replace(/[^0]/g, '').length;
  const s = x.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: pat.includes(',') });
  return minus(s === '-0' ? '0' : s) + (pct ? '%' : '');
}
function sheetTable(sh) {
  const st = {};
  for (const f of sh.formats || []) for (const r of f.ranges) for (const k of cellsOf(r)) {
    const s = (st[k] ||= {});
    const fm = f.format;
    if (fm.numberFormat?.pattern) s.pat = fm.numberFormat.pattern;
    if (fm.font?.bold) s.b = true;
    if (fm.font?.color?.hue === 'blue') s.in = true;
    if (fm.fillColor) s.fill = true;
    if (fm.alignment?.horizontal === 'right') s.r = true;
    if (fm.alignment?.wrap === 'wrap') s.w = true;
  }
  const widths = {};
  for (const w of sh.columnWidths || []) { const [a, b = a] = w.columns.split(':'); for (let c = colNum(a); c <= colNum(b); c++) widths[c] = w.widthInPixels; }
  const rows = Object.entries(sh.rows).map(([r, cells]) => [+r, cells]).sort((a, b) => a[0] - b[0]);
  const ncol = Math.max(...rows.map(([, c]) => c.length));
  // drop columns that are empty in every row
  const used = [...Array(ncol).keys()].filter((c) => rows.some(([, cells]) => cells[c] != null && cellValue(cells[c]) !== ''));
  // column widths as in the sheet (90%); the first column never takes more than 46% of a phone screen
  const px = used.map((c) => Math.round((widths[c + 1] || 100) * 0.9));
  const cols = px.map((w, i) => `<col style="width:${i ? `${w}px` : `min(${w}px, 46vw)`}">`).join('');
  const minW = `calc(${px.slice(1).reduce((a, b) => a + b, 0)}px + min(${px[0]}px, 46vw))`;
  const trs = rows.map(([r, cells]) => {
    const vals = used.map((c) => cellValue(cells[c] ?? null));
    if (vals.every((v) => v == null || v === '')) return '<tr class="blank">' + used.map(() => '<td></td>').join('') + '</tr>';
    const header = used.some((c) => st[`${r}:${c + 1}`]?.fill);
    // a long text alone in the first cell of a row spans the row (titles and notes)
    if (vals.slice(1).every((v) => v == null || v === '') && typeof vals[0] === 'string' && vals[0].length > 60) {
      const s = st[`${r}:1`] || {};
      return `<tr${header ? ' class="hd"' : ''}><td colspan="${used.length}" class="span${s.b ? ' b' : ''}"><div>${esc(vals[0])}</div></td></tr>`;
    }
    const tds = used.map((c, i) => {
      const s = st[`${r}:${c + 1}`] || {};
      const v = vals[i];
      const cls = [];
      let out = '';
      if (typeof v === 'number') { out = fmtNum(v, s.pat); cls.push('n'); } else if (typeof v === 'boolean') { out = v ? 'TRUE' : 'FALSE'; cls.push('n'); } else if (v != null) out = esc(v);
      if (s.b) cls.push('b');
      if (s.in) cls.push('in');
      if (s.r) cls.push('r');
      if (s.w || (typeof v === 'string' && v.length > 40)) cls.push('w');
      return `<td${cls.length ? ` class="${cls.join(' ')}"` : ''}>${out}</td>`;
    }).join('');
    return `<tr${header ? ' class="hd"' : ''}>${tds}</tr>`;
  }).join('\n');
  return `<div class="sheet-wrap"><table class="sheet" style="min-width:${minW}"><colgroup>${cols}</colgroup>\n${trs}\n</table></div>`;
}
function buildSheet(key) {
  const d = DOCS[key];
  const data = readJSON(path.join(ROOT, d.src));
  const dir = path.join(OUT, key);
  freshDir(dir);
  const xlsx = `${d.file}.xlsx`;
  const walkthrough = `${SITE}${BASE}model-walkthrough/`;
  const about = [
    data.title,
    `Exported from the live Claude Sheet on ${day(data.readAt || TODAY, true)} (revision ${data.revision}).`,
    'Formulas are kept: change an input and the rest recalculates.',
  ];
  if (key === 'financial-model') about.push('Figures in ₹ lakh unless the unit column says otherwise; prices exclude GST.', 'Blue cells on the Inputs sheet are the assumptions you can change.', `The model walkthrough explains the model in plain words and has an interactive calculator: ${walkthrough}`);
  if (key === 'geography-scorecard') about.push('Edit the weights in row 1 of the Scorecard sheet: scores and ranks recalculate.');
  const res = JSON.parse(py('sheet-xlsx.py', [path.join(ROOT, d.src), path.join(dir, xlsx), ...about]));
  const bytes = fs.statSync(path.join(dir, xlsx)).size;
  const intro = key === 'financial-model'
    ? `<p class="note">The spreadsheet keeps every formula: open it in Excel, Google Sheets or Numbers and change the blue input cells. For a guided tour with an interactive calculator, read the <a href="../model-walkthrough/">model walkthrough</a>.</p>`
    : `<p class="note">The spreadsheet keeps every formula: open it in Excel, Google Sheets or Numbers and change the weights in row 1 to see the ranking move.</p>`;
  const legend = key === 'financial-model' ? '<p class="legend"><span class="in">Blue</span> figures are inputs. ₹ lakh unless the unit column says otherwise.</p>' : '';
  const body = `<h1>${esc(data.title)}</h1>
<p class="byline">${data.sheets.length} sheets: ${data.sheets.map((s) => esc(s.name)).join(', ')}.</p>
${intro}
${legend}
${data.sheets.map((s) => `<h2 id="${esc(s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}">${esc(s.name)}</h2>\n${sheetTable(s)}`).join('\n')}`;
  fs.writeFileSync(path.join(dir, 'index.html'), page({ title: data.title, body, mainClass: 'doc wide', downloads: [{ label: 'Excel', href: xlsx, bytes }], footer: exportedNote('live spreadsheet', data.readAt || TODAY, 'The live version may be newer.') }));
  return { exportedAt: data.readAt || TODAY, source: `revision ${data.revision}, ${res.formulas} formulas`, files: [{ label: 'Excel', href: `${BASE}${key}/${xlsx}`, bytes }] };
}

// ---------- updated date ----------
// `updated` (shown on /x) moves only when a document's inputs change, so re-running the export
// does not mark every page as new. `exportedAt` stays the date of the last export.
function filesOf(p) {
  if (!fs.existsSync(p)) return [];
  if (!fs.statSync(p).isDirectory()) return [p];
  return fs.readdirSync(p).sort().flatMap((f) => filesOf(path.join(p, f)));
}
function inputHash(key) {
  const d = DOCS[key];
  const files = d.kind === 'doc' ? ['html', 'pdf'].map((x) => path.join(IN, 'docs', `${key}.${x}`)) : filesOf(path.join(ROOT, d.src));
  const h = createHash('sha256');
  for (const f of files) if (fs.existsSync(f)) {
    let b = fs.readFileSync(f);
    if (d.kind === 'sheet') { const j = JSON.parse(b); delete j.readAt; b = Buffer.from(JSON.stringify(j)); }
    h.update(path.basename(f)).update(b);
  }
  return h.digest('hex').slice(0, 16);
}

// ---------- main ----------
async function build(what) {
  fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'scripts', 'export', 'doc.css'), path.join(OUT, 'assets', 'doc.css'));
  const manifest = readJSON(MANIFEST, { token: TOKEN, base: BASE, docs: {} });
  for (const [key, d] of Object.entries(DOCS)) {
    const group = { doc: 'docs', page: 'pages', deck: 'deck', sheet: 'sheets' }[d.kind];
    if (what !== 'all' && what !== group && what !== key) continue;
    console.log(`- ${key}`);
    const r = d.kind === 'doc' ? await buildDoc(key) : d.kind === 'page' ? buildPage(key) : d.kind === 'deck' ? await buildDeck(key) : buildSheet(key);
    if (!r) continue;
    const htmlBytes = fs.statSync(path.join(OUT, key, 'index.html')).size;
    const prev = manifest.docs[key] || {};
    const inputs = inputHash(key);
    // first run with this field: assume the inputs were unchanged since the last export
    const updated = prev.inputs && prev.inputs !== inputs ? r.exportedAt : (prev.updated || prev.exportedAt || r.exportedAt);
    manifest.docs[key] = { href: `${BASE}${key}/`, claude: `https://claude.ai/artifact/${d.claude}`, bytes: htmlBytes, ...r, updated, inputs };
  }
  manifest.updatedAt = TODAY;
  fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log(`\nwrote ${path.relative(ROOT, OUT)}/ and ${path.relative(ROOT, MANIFEST)}`);
  if (warnings.length) console.log(`\n${warnings.length} warning(s):\n` + warnings.map((w) => '  - ' + w).join('\n'));
}

const [cmd = 'all', ...rest] = process.argv.slice(2);
if (cmd === 'import') {
  if (rest.length !== 2) throw new Error('usage: node scripts/export-docs.mjs import <doc-key> <saved-file>');
  importExport(rest[0], rest[1]);
} else {
  await build(cmd);
}
