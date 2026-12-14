# Decision register: protocol

**The archive is `src/data/decisions.json`; the page is https://anapana.gozaika.in/y/** (noindex, not in navigation, same privacy as /x). Every decision, made or waiting, has one entry there. The decision log (`planning/update-v3.md`) keeps the reasoning; the register keeps the verdicts, their ids and their status, so documents can be checked against one baseline and cannot drift.

## The scheme
- **Id: `AREA-nn`.** `AREA` is one of the twelve four-letter codes below; `nn` is a two-digit serial per area (`SITE-07`), three digits after 99 (`SITE-100`). Serials follow the order entries were added, not dates.
- **Ids are permanent.** Never renumber, never reuse, never delete. When a decision changes, add a new entry with a new id, set the old one to `"superseded"` with `supersededBy`, and set `supersedes` on the new one. Both must point at each other (the build checks).
- **Areas:** STRA strategy and positioning · PROD products and catalogue · FINA finance and model · LEGL legal, permissions, tax · OPER operations and safety · TEAM people and partners · BRND brand and name · SITE website · APPS app · ARCH technology and infrastructure · CAMP camp and basecamp · MKTG marketing and sales. Labels live in the `areas` array of the JSON; the page reads them from there.
- **Score (importance and urgency):** 0 blocks work now · 1 blocks soon · 2 needed this quarter · 3 needed before Gate 0 · 4 useful · 5 least critical. Decided items keep the score they had when decided. Say why in the recommendation.
- **Status:** `pending` (owner must choose), `decided`, `superseded`.
- **Owner:** `founder`, or `claude` for a call the founder delegated (most COO and CMO verdicts in the log).

## Fields
`id`, `area` (the id's prefix), `title` (short), `status`, `owner`, `score`, `raised` (ISO date), `due` (ISO or null), `decided` (ISO or null), `question` (pending: exactly what to choose, with options), `recommendation` (pending: Claude's default and why, one or two sentences, ending with why this score), `decision` (decided: what was decided), `reason` (one line), `note` (optional context, such as the founder's own words), `links` (`[{label, href}]`), `log` (reference such as `update-v3.md §17.4`), `supersedes`, `supersededBy`.

- **Links:** 2–4, the ones needed to decide. Document copies as site-relative paths `/x/dvy24z37ezfd/<key>/` (keys in `src/data/library.ts`; the build fails on an unknown key); the live Claude version where it helps (URLs in CLAUDE.md); site pages as `/enquire/` and so on.
- **Decision-log link:** added by the page from `log` when it starts with `update-v3.md` and names a section (`§17.4` → that heading on GitHub, via `logAnchors`). After adding a numbered section to the log, run `node scripts/decision-log-anchors.mjs --write`. For an unnumbered subsection, put its GitHub link in `links` yourself (slug rule in that script); the page then adds no second one.
- **Published.** The JSON ships with the website. Business wording only: no family, property, personal finances or nationality status of named people. Link to the documents for detail.

## Working rules
1. A new decision or a change: write it in the decision log first, then add or supersede the entry here, then update every affected document (CLAUDE.md "Shared documents").
2. When the founder answers a pending item: set `status` to `decided`, fill `decision`, `decided` and `reason`; keep `question` and `recommendation` as the record of what was asked.
3. Update the top-level `updated` date. `npm run build` validates the file (ids, areas, dates, scores, links, supersede chains).

## Dates used in the seed (14 Dec 2026)
- Sections 0–13 of the decision log carry no date; they were written before the repository existed (committed 13 Dec 2026). Their entries use **12 Dec 2026**. So do the working name, the first tagline, the region choice and the rules taken from CLAUDE.md.
- Sections 14–16: 13 Dec 2026. Section 17 and the items from `planning/status.md` ("Waiting on the founder"): 14 Dec 2026.
- The seed holds 86 entries: 69 decided, 7 superseded, 10 pending.
