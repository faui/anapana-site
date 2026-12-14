#!/usr/bin/env node
// Full-text search index for /x (runs after `astro build`, see package.json "build").
// Pagefind indexes only the document copies under dist/x/<token>/<key>/ and writes the index to
// dist/x/_pagefind/, so it inherits the /x noindex and no-store headers in vercel.json. The list
// page (src/pages/x/index.astro) loads /x/_pagefind/pagefind.js with its own search box; the
// prebuilt Pagefind UI files are not used and are removed to keep the deployment small.
// The public site loads nothing from here.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as pagefind from 'pagefind';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'dist');
const OUT = path.join(SITE, 'x', '_pagefind');
const { token } = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'shared-docs.json'), 'utf8'));

const { index, errors } = await pagefind.createIndex({ forceLanguage: 'en' });
if (!index) throw new Error('pagefind: ' + errors.join('; '));
const added = await index.addDirectory({ path: SITE, glob: `x/${token}/*/index.html` });
if (added.errors.length) throw new Error('pagefind: ' + added.errors.join('; '));
fs.rmSync(OUT, { recursive: true, force: true });
const written = await index.writeFiles({ outputPath: OUT });
if (written.errors.length) throw new Error('pagefind: ' + written.errors.join('; '));
await pagefind.close();

for (const f of fs.readdirSync(OUT)) if (/-ui\.(js|css)$|^pagefind-highlight\.js$/.test(f)) fs.rmSync(path.join(OUT, f));
const bytes = (p) => (fs.statSync(p).isDirectory() ? fs.readdirSync(p).reduce((n, f) => n + bytes(path.join(p, f)), 0) : fs.statSync(p).size);
console.log(`search: indexed ${added.page_count} documents into dist/x/_pagefind (${Math.round(bytes(OUT) / 1024)} KB)`);
