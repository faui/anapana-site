#!/usr/bin/env node
// Refreshes `logAnchors` in src/data/decisions.json from the headings of the decision log
// (planning/update-v3.md), so /y can link each decision's `log` reference ("update-v3.md §17.4")
// to the right heading on GitHub. Run it locally after adding a numbered section to the log:
//   node scripts/decision-log-anchors.mjs          (prints the map)
//   node scripts/decision-log-anchors.mjs --write  (writes it into decisions.json)
// planning/ never reaches Vercel, so the map is stored in the JSON, not read at build time.
// Slugs follow GitHub's rule (github-slugger): lower case, drop everything that is not a letter,
// digit, space, hyphen or underscore, spaces become hyphens, repeats get -1, -2.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LOG = path.join(ROOT, 'planning', 'update-v3.md');
const DATA = path.join(ROOT, 'src', 'data', 'decisions.json');

const seen = new Map();
const slug = (text) => {
  const base = text.toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, '').replace(/ /g, '-');
  const n = seen.get(base) || 0;
  seen.set(base, n + 1);
  return n ? `${base}-${n}` : base;
};

const anchors = {};
for (const line of fs.readFileSync(LOG, 'utf8').split('\n')) {
  const m = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(line);
  if (!m) continue;
  const text = m[2].replace(/\*\*|__|`/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1');
  const s = slug(text);
  // numbered headings: "## 14. v3.2: …" → "14"; "### 17.4 Pending …" → "17.4"; "### 2a. …" → "2a"
  const num = /^(\d+(?:\.\d+)?[a-z]?)[.\s]/.exec(text);
  if (num && !(num[1] in anchors)) anchors[num[1]] = s;
}

if (process.argv.includes('--write')) {
  const data = JSON.parse(fs.readFileSync(DATA, 'utf8'));
  data.logAnchors = anchors;
  fs.writeFileSync(DATA, JSON.stringify(data, null, 2) + '\n');
  console.log(`decisions.json: ${Object.keys(anchors).length} log anchors written`);
} else {
  console.log(JSON.stringify(anchors, null, 2));
}
