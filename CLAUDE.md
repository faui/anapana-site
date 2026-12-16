# Bhuma: project context for Claude sessions

Bhuma (भूमा, "the vast"; the name since 14 Dec 2026, BRND-13 and BRND-14; formerly the working name Anapana, which records of the past keep) is a planned practice-led outfitter in the Sahyadri hills between Mumbai and Pune (India): practice at the centre (steady attention, through the breath, never charged for), held by long walks, a vegetarian house table, the land and its stories; Ayurvedic care, First Rope as the one climbing add-on, and a later owned garden-cottage basecamp. Launch Friday 6 October 2028, worked backward (see `planning/update-v3.md` section 14): groundwork and company in 2027, Gate 0 end January 2028, founder on the ground full time from April 2028, monsoon pilots June–September 2028, basecamp opens October 2030. The founder is CTO and builds the app and website with Claude Code. Budget: zero for now (free tiers only).

## This repository
- The marketing website: Astro static site (GSAP, Lenis, three.js), deployed on Vercel at https://bhuma.gozaika.in (since 15 Dec 2026, SITE-15; anapana.gozaika.in redirects there permanently, SITE-16; keep that DNS record); also https://bhuma-journeys.vercel.app (Vercel team `team_NAkhZyT8h7dhd1PVj6teXKVd`, project `bhuma`, renamed from `anapana` on 14 Dec 2026, SITE-14). The repository keeps its name `faui/anapana-site`.
- `planning/`: source of truth for the business decisions and the model (private repository; contains business and personal details, never publish it). Read `planning/update-v3.md` first (section 0 = verdicts on ideas; 20 = the name Bhuma; 11 = v3.1 assumptions; 12 = Trail Fellows; 13 = app decisions; 14 = timeline; 17 = research round 1 and v3.3; 18 = re-orientation, climbing as an add-on; 19 = practice at the centre, price tier, catalogue stages, the v3.5 base case and the name; 21 = independent venture review; 22 = the model reopened on 15 Dec 2026; 23 = the rooted-origin angle of 16 Dec 2026). Two candidates were tested on paper and neither is the base case: the school without walls (`planning/research/model-search/`, proposal `17-definition-v3.md`, `node planning/model-v40.js`), set aside by the founder (STRA-26, STRA-28: travel, not a school and not a farm); and a kept valley (`planning/research/origin-angle/`, evaluation `05-evaluation.md`, `node planning/model-v41.js`), judged a way to run the product and not a model (STRA-29). The next step is buyer conversations, not a further model (STRA-30, STRA-27; the founder's test is TEAM-06; STRA-25). Model: `node planning/model-v35.js` (base case = `V35`; v3.2–v3.4 kept for reference). `planning/brand.md` = brand rules. `planning/sources/` and `planning/deck/` = editable sources of the published pages and deck; `planning/exports/` = inputs of the shared-document export. The deploy script skips `planning/`, so `planning/` itself never reaches Vercel. Exported copies of the documents are published under `/x/` (see "Shared documents" below).
- `/y` (`src/pages/y/index.astro`): the founder's decision register, read from `src/data/decisions.json` (the permanent archive of every decision, ids AREA-nn; protocol in `planning/decisions-protocol.md` and status.md). Pending by default, filters for area, score and dates. Noindex like /x.
- `/x` (`src/pages/x/index.astro`): the founder's list of the website-hosted document copies, each with a small "Claude ↗" link to the live version (owner only). The copies live under `/x/dvy24z37ezfd/<key>/`; the old list address `/x/dvy24z37ezfd/` redirects to `/x/`. Everything under `/x` is noindex (vercel.json headers, robots.txt), not in navigation, no sitemap. Founder's choice (13 Dec 2026): keep the /x route, no password.

## How to work in this project
- Start every session by reading this file, then `planning/status.md` (core tenets: quality bar, drift protocol, operating model, /y; then current state, next tasks), then the pending decisions in `src/data/decisions.json` (shown at /y), then the relevant section of `planning/update-v3.md`. The tenets in status.md bind every thread: no change without a decision id, never relitigate a decided item, questions for the founder go on /y.
- End every work block by updating `planning/status.md`, then commit and push. That file is the handoff between threads. End every task's closing message with the handoff line (STRA-21): whether it is safe to start a new thread, and why.
- This thread orchestrates; helpers do bounded jobs: Sonnet for mechanical work, Opus for analysis and writing, Fable only for hard judgement calls. Check a helper's result before reporting it.
- The founder wants autonomous, high-quality work: do not stop to ask when a sensible default exists; batch questions that truly need the founder.
- The founder's notes are ideas, not directives. Act as CMO and COO: reject or change what does not make business or operational sense, and say why.
- Quality bar: uncompromised quality, quiet comfort (STRA-16), for the business and everything that represents it.
- Refer to the founder as "the founder" or they/them (pronouns not stated). Keep the founder's personal details out of anything sent to outside services.
- Git: commit with `git -c user.name="Bhuma" -c user.email="noreply@anthropic.com" commit`, then `git pull --rebase origin main` and `GIT_TERMINAL_PROMPT=0 git -c push.negotiate=true push origin main`. Never force-push.
- A scheduled check-in fires into the session that created it. A new session schedules its own and deletes stale ones it finds with list_triggers.

## Published documents (claude.ai artifacts; links always open the latest version)
| Document | URL | Slug |
|---|---|---|
| Business plan | https://claude.ai/artifact/Me9VJ2CBPU2HgsGCPAfzkH | a7268603-ad95-446f-a4b8-085ecd754c52 |
| Launch roadmap and checklist | https://claude.ai/artifact/EngsM6kP24UFEhoe5XPSNm | 6fa7d77f-34f0-4573-b52e-93c80e226f82 |
| Product catalogue | https://claude.ai/artifact/U8kZsYHagAKGWpKJYvrDWe | dbbbcc96-88b3-4a58-a44d-832933375cff |
| App specification | https://claude.ai/artifact/P2WhHGgopfdNXWNCyY7fai | b25f181b-8fa1-4674-8cd1-78104d6f861b |
| Website specification | https://claude.ai/artifact/DSqvt2qnvAnDZCHhgYTdpj | 64c96966-22f1-42da-97dc-96fb555de140 |
| Financial model (sheet) | https://claude.ai/artifact/81SCyndpY4GnY76TDiTABV | 38bf8133-fe7a-459a-a849-bbc4ebbd5ac4 |
| Model walkthrough | https://claude.ai/artifact/4hFW2xDKeL3zNvNoMJcLmo | 1dea1a63-743a-4d36-92dc-8d0b15eabcda |
| Investor deck | https://claude.ai/artifact/EtFG1LmYUQC916DtZW8NRr | 706e85a8-5023-4464-bf68-6c5e82f7e93d |
| Business idea page | https://claude.ai/artifact/SPXbSrq4urZFnrX44UucNW | cd99af00-3253-4101-ba8a-b71fd2a17b3b |
| Brand kit | https://claude.ai/artifact/DWbSFXuDfo2SecA4ujHA8X | 654f746d-3111-4cfa-9763-e5498ce945d8 |
| Geography scorecard | https://claude.ai/artifact/8LsbtrSKbyZT9DAmNRr99o | 3b76495f-0f21-48ff-af3e-cd47046a41e6 |
| Questions for lawyer and accountant | https://claude.ai/artifact/X9Hf8fFagtdon6hUW1rerT | f41a601f-4c18-44f0-ae11-4b6ec80611f0 |
| Friction dossier 1: permission to operate, monsoon rules, safety and insurance | https://claude.ai/artifact/EoRkzXd6faWAvygk6A9BQo | 6fc24621-f2b2-4c58-ba30-1fea681db7fc |
| Friction dossier 2: demand, competition, partner supply and the name | https://claude.ai/artifact/SD1eVgaHXEdTK8SmikCL8k | cc21ca46-2b1f-4a79-aa16-22239ebaeff5 |
| Decision memo on the name | https://claude.ai/artifact/GjuEqn2es6PkVhAvbr53M3 | 7f7682ed-fe74-4506-826b-af169301fc82 |
| Sahyadri re-evaluation after research round 1 | https://claude.ai/artifact/9r3wiUvqEq3z9JcNVTqRK4 | 47a25e30-3956-45ca-8f1c-d55a35cbffd7 |
| Positioning review: practice at the centre | https://claude.ai/artifact/V8GrXGUQvtwMZu14zVuUuq | e3c3dbf0-5cf4-43f9-bac5-00f024245404 |
| Catalogue scoring and the expansion ladder | https://claude.ai/artifact/JfUMZm5FzAFzKGWgQ7tUci | 8f0a7a73-d69c-43df-acad-c2d65f27abdb |
| Name shortlist: Sanskrit candidates | https://claude.ai/artifact/E19qAJAjLXffCoARwju94u | 694c3e95-fd14-42e9-8a76-d4e96e3db702 |
| Independent venture review | https://claude.ai/artifact/KB16fpKEYdGHwGH9m9WYMK | 9329fe6a-d463-44a9-ac02-4b7641f30f7e |
| Website preview | https://claude.ai/artifact/CWtrgL273bWwTiZ62Ans6L | – |

When a decision changes, update `planning/update-v3.md` (or add a new section) first, then every affected document, so they never drift apart. Before republishing an artifact, read its live version: the founder may have edited it.

## Shared documents: re-export after every document change
The founder shares the documents from https://bhuma.gozaika.in/x/ (no password). Static copies live in `public/x/dvy24z37ezfd/<key>/`; `src/data/shared-docs.json` (generated) feeds the list page. After any document changes, refresh its inputs, then rebuild:
1. Claude Docs docs: `export` the tab twice, `format: "html"` and `format: "pdf", paper: "a4"`, with `container: {kind: "project", id: <project>}`, `file: <tab>`. Large results are saved to a file; run `node scripts/export-docs.mjs import <key> <saved file>` for each (writes `planning/exports/docs/<key>.html|.pdf`). Keys, projects and tabs: `business-plan` a7268603-ad95-446f-a4b8-085ecd754c52 / f925cada-9eba; `roadmap` 6fa7d77f-34f0-4573-b52e-93c80e226f82 / ab5ac265-cc2c; `catalogue` dbbbcc96-88b3-4a58-a44d-832933375cff / 3774fa05-84ac; `app-spec` b25f181b-8fa1-4674-8cd1-78104d6f861b / 4f4776a7-c42f; `website-spec` 64c96966-22f1-42da-97dc-96fb555de140 / 20ef38b1-230c; `counsel-questions` f41a601f-4c18-44f0-ae11-4b6ec80611f0 / 6f842bed-30fb; `friction-permissions` 6fc24621-f2b2-4c58-ba30-1fea681db7fc / 4bd13597-5590; `friction-market` cc21ca46-2b1f-4a79-aa16-22239ebaeff5 / 1a6a1246-54f3; `name-memo` 7f7682ed-fe74-4506-826b-af169301fc82 / 34d2d68e-863e; `sahyadri-revaluation` 47a25e30-3956-45ca-8f1c-d55a35cbffd7 / 95082a18-29d0; `positioning-review` e3c3dbf0-5cf4-43f9-bac5-00f024245404 / b54c9cf8-69e8; `catalogue-scoring` 8f0a7a73-d69c-43df-acad-c2d65f27abdb / ccc9e79a-5676; `name-shortlist` 694c3e95-fd14-42e9-8a76-d4e96e3db702 / b726a2aa-f3d4; `venture-review` 9329fe6a-d463-44a9-ac02-4b7641f30f7e / a83d205e-0bda. Charts come from the PDF as images (the HTML export has none); export both at the same revision.
2. HTML pages (business idea, model walkthrough, brand kit): `read_file` the live `index.html` and copy it to `planning/sources/<key>.html` if it differs. Deck: `read_file` `project/deck.json`, `project/deck.css` and every `project/slides/*.html` listed in deck.json into `planning/deck/`.
3. Sheets (financial model, geography scorecard): no file export exists. Docs `read` with `engine: "workbook"`, `ref: {object: "node", id}` (financial model ed681dc7-caf8 in 38bf8133-…; scorecard d4a7f9e7-18f5 in 3b76495f-…): `readSheets`, then `readCells` and `readCellFormats` per sheet; update `planning/exports/sheets/<key>.json` (formula cells as `{formula, value}`, plus revision and readAt).
4. `node scripts/export-docs.mjs` (or `docs`, `pages`, `deck`, `sheets`, `<key>`; about 15 s; it prints warnings for unknown claude.ai links or leftover claude runtime code), then `npm run build`, and open each page on a phone-sized and a desktop viewport. Needs Playwright (global), sharp, python3 with pypdf, pillow and openpyxl, and HTTPS_PROXY (deck fonts from Google Fonts). The export is not part of `npm run build` (Vercel builds without `planning/`): the generated `public/x/` and `src/data/shared-docs.json` are what gets deployed, so keep them in the repository.
5. Adding a new document to the library: add it to `DOCS` in `scripts/export-docs.mjs` (and a step above for its inputs), export it, then add one line to `src/data/library.ts` (key, group, title, one-line description; the groups are in the same file). Pick a short-link code in `src/data/short-links.json` plus the three rewrites in vercel.json only if it should be shareable. `npm run build` then indexes it for the /x search (Pagefind, `scripts/search-index.mjs`, index at `/x/_pagefind/`; only `/x/dvy24z37ezfd/<key>/index.html` pages are indexed; the copy template marks its header, footer and contents with `data-pagefind-ignore`). The "updated" date on /x is `updated` in shared-docs.json: it moves only when a document's export inputs change; the dot marks changes in the last 7 days.

## Base-case figures (v3.5, ₹ lakh; decision log §19.5, `node planning/model-v35.js`, base = `V35`)
Pre-launch 2027: −17. Investment 913 (₹9.1 crore, ≈ $1.04 million); revenue 143 / 634 / 1,444 / 2,478 / 3,306 (2028–32); EBITDA −97 / −109 / −5 / 327 / 579 (18% in 2032); 2028 cash need 169; payback 2033; simpler stays (₹6,500 a guest-night) 875 / 602 / 2033; asset-light with camp ₹5.1 crore (no camp ₹4.7 crore); bookings 35% lower ₹11.6 crore, no payback by 2040; Journeys and Teams both at half ₹10.4 crore, payback 2036. (v3.2–v3.4 kept for reference; v3.4 was 857 / 627 / 2033.)

## Environment and media (cloud sessions)
- Vercel: deploys happen by pushing to `main` (the project is linked to the GitHub repository). `ignoreCommand` in vercel.json skips the build when no site file changed (src, public, api, config). Do not also run the API deploy script, or every change deploys twice; keep `NODE_USE_ENV_PROXY=1 node scripts/deploy-vercel.mjs . team_NAkhZyT8h7dhd1PVj6teXKVd bhuma --prod` for emergencies only. Free (Hobby) tier: keep deployments few (retention: production 1 week, others 1 day) and the site output small (about 40 MB). Token saved as a network secret for `api.vercel.com`; the Vercel CLI cannot be used (vercel.com is blocked).
- Cloudflare Workers AI (free tier, 10,000 neurons/day): token saved for `api.cloudflare.com`; account `6661e6f579f02ccb7e4d2721af4f2a16`; model `@cf/black-forest-labs/flux-2-klein-4b`. Script: `scripts/generate-media.mjs`.
- Pixabay: key in env var `PIXABAY_API_KEY`; script `scripts/fetch-pixabay.mjs` (search → write `media/pixabay/picks.json` → fetch). Photos and short video loops.
- Wikimedia Commons: real photos of real places (`scripts/fetch-commons.mjs`), credited on `/credits/`.
- Gemini: key works but image models need billing (not used: zero budget).
- Node fetch needs `NODE_USE_ENV_PROXY=1` to use the proxy.
- Network: Unrestricted (since 14 Dec 2026), so research can open source pages. The environment also holds dev keys from the founder's other startup (Supabase, Razorpay test, Resend, Turnstile, Upstash and others); the founder allows reusing them where the infrastructure fits.

## Rules
- Real forts, caves and named places: real photographs only. AI images only for atmosphere, always labelled AI-generated with the model on `/credits/`.
- No fabricated testimonials, press logos, awards or guest counts.
- Heritage content is respectful and non-political; giving content shows no poverty imagery and no children's photos.
- Plain, short sentences in the brand voice. Prices exclude GST.

## Open items
- Enquiry form: RESEND_API_KEY, ENQUIRY_TO and ENQUIRY_FROM are set in Vercel, but the borrowed Resend key is rejected as invalid (13 Dec 2026); needs a new key. The API reply includes `mailed: true/false` for testing.
- Map marker positions approximate; Devanagari and Marathi text need a native reader.
