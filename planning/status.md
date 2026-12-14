# Status and handoff (read after CLAUDE.md)

Updated: 14 Dec 2026 (evening UTC). Update this file at the end of every work block, then commit and push. A new session needs only CLAUDE.md, this file, the decision register (`src/data/decisions.json`, shown at https://anapana.gozaika.in/y/) and the decision log (`planning/update-v3.md`).

## Core tenets (every thread follows these; they are not reopened)

### 1. The quality bar
- **Uncompromised luxury, best-in-class contemporary service.** Anapana is judged against the best small luxury outfitters in the world (the standard of Aman, Wilderness, Mountain Lodges of Peru, Butterfield & Robinson), not against Indian trek operators. Everything that represents the business meets that bar: trips, documents, the website, the app, emails, even a spreadsheet the founder shares.
- **What that means in practice:** one named host per guest from enquiry to the trip's end; a human reply to every enquiry within the working day; nothing promised that we cannot deliver every time (no "luxury lodge" where none exists, no route that an order can close without a fallback); safety, permission and insurance before revenue; real photographs of real places, AI images only for atmosphere and always labelled; no fabricated testimonials, press, awards or guest counts; plain, short sentences in the brand voice; prices exclude GST; every page checked on a phone and a desktop, accessible (WCAG 2.2 AA) and fast.
- **Contemporary:** the app and the website are part of the service, not marketing. Booking, waivers, payment, live safety tracking and the after-trip practice plan work as well as the best consumer apps.
- **When in doubt, cut rather than dilute.** A smaller catalogue done perfectly beats a larger one done adequately.

### 2. Protocol for eliminating drift
1. **One chain of truth, in this order:** the decision register (`src/data/decisions.json`, shown on /y) → the decision log (`planning/update-v3.md`, with reasons, numbers and sources) → the model (`planning/model-v3x.js`) → the published documents (Claude Docs and artifacts) → the /x copies and the website. A lower link never disagrees with a higher one; if it does, the lower one is wrong and is fixed.
2. **No change without a decision id.** Any change to strategy, products, prices, dates, brand or the operating model gets a register entry (AREA-nn) before any document changes. Commits that apply a decision name its id.
3. **Decided means decided.** A decided item is changed only by a new decision that supersedes it (new id; the old one is marked superseded, never edited or deleted). Founder-owned decisions are changed only by the founder. New evidence against a decision becomes a **pending** entry on /y with the evidence; nothing is changed silently.
4. **Propagate completely, in one pass.** After a decision: decision log → model (if numbers move) → every affected document (the list in the log section) → re-export /x → website → this file. Before republishing an artifact, read its live version (the founder may have edited it).
5. **Check against the register before writing.** Before drafting copy, specs or numbers, search `decisions.json` for the area; helpers receive the relevant ids and figures in their brief, and their output is checked against them before it is reported.
6. **Figures come from the model only.** Base-case figures are quoted from the current model run and CLAUDE.md; never retyped from memory or an older document.

### 3. One operating model for every thread
- **Start:** read CLAUDE.md, this file, the pending items on /y (`decisions.json`, status "pending"), then the relevant decision-log section. Delete stale scheduled check-ins (list_triggers); schedule one about 5 hours ahead before long work.
- **Work:** this thread orchestrates; helpers do bounded jobs (Sonnet mechanical, Opus analysis and writing, Fable hard judgement calls). Act autonomously where a sensible default exists; the founder's notes are ideas, judged as CMO and COO, with the verdict and reason recorded.
- **Never relitigate.** Do not reopen a decided item, re-derive settled facts or re-ask a question the register already answers. Do not contradict the register in a document, a reply or a helper brief.
- **Questions for the founder go on /y, not only in chat.** Each gets a pending entry with a score, a due date, a recommended default and links to what the founder needs to decide. In chat, list only the new ones by id.
- **End:** update the register (new decisions, answers recorded with dates), this file, commit, push.

### 4. Managing /y (the decision register)
- **File:** `src/data/decisions.json` is the permanent archive of every decision, in git. Protocol details: `planning/decisions-protocol.md`.
- **Ids:** AREA-nn, AREA one of STRA, PROD, FINA, LEGL, OPER, TEAM, BRND, SITE, APPS, ARCH, CAMP, MKTG; nn the next serial in that area. Ids are never reused or renumbered.
- **Score (importance and urgency together):** 0 blocks work now · 1 blocks soon · 2 needed this quarter · 3 needed before Gate 0 · 4 useful · 5 least critical. Re-score pending items at every work block; a due date that passes without an answer moves the score down by one (more urgent) and is flagged in this file.
- **Recording an answer:** the founder answers by id (in chat, or by editing the entry). The thread sets status "decided", the decided date, the decision text and reason, then propagates (protocol step 4). Delegated calls (owner "claude") are recorded the same way, so the founder can overrule them by id.
- **/y is private by obscurity, like /x:** noindex, not linked from the site. No personal details in the register: business wording only, with links to the documents.

## Where things stand
- Business: published documents still show the v3.2 base case. Model v3.3 (`planning/model-v33.js`, decision log section 17) is the new proposed base after research round 1: investment ₹8.88 crore (was 7.45), EBITDA 2032 ₹6.23 crore (18%), payback 2033; Weekend ₹36,000 from launch (pilots ₹30,000), lodge cost ₹8,000 per guest-night, mobile camp from Oct 2029, monsoon pilots on private land, new insurance and site costs. Downside is worse than v3.2: bookings 35% lower needs ₹11.4 crore and does not pay back by 2040. Not yet propagated to the documents (list in section 17.5).
- Research round 1 done and checked against source pages on 14 Dec (corrections in decision log 17.7; the Claude Docs still show the unchecked version): `planning/research/` friction dossier 1 (permissions, monsoon, safety, insurance), dossier 2 (market, competitors, lodges, name), name decision memo. Published as Claude Docs and on /x (Research group; short links /d/gojfpa, /d/ihmh4l, /d/991lx2).
- Counsel brief: L19–L27 and an insurance-broker list added 14 Dec. L27 (the name) answer needed by 28 Feb 2027.
- Website: live at anapana.gozaika.in; deploys on every push to `main`; `ignoreCommand` skips builds when no site file changed; retention production 1 week, others 1 day. /x is a library with Pagefind search and groups (`src/data/library.ts`). Business idea page has a pause control.
- Brand: "Go out to go in."; One breath wordmark; breath 4 s in, 2 s still, 6 s out.
- Network: Unrestricted since 14 Dec 2026 (founder's request; Default environment, so it applies to all the founder's sessions on it). The borrowed environment variables from the founder's other startup are dev keys; the founder said they may be reused.
- Permissions: repo `.claude/settings.json` (broad allow list, writes anywhere, force-push denied, artifact publish hook). This session also has a copy in `/root/.claude/settings.json` because it started before the repo was attached; sessions started with the repo selected read the repo file.

## Next (in order)
1. Founder's answers (asked 14 Dec): (a) take "Anapana" out of product names now ("guided practice", "The Circle", "the Basecamp"); (b) will they run the quiet guest test (12–15 people who have sat a course) in Jan–Feb 2027. Then prepare the test script and a neutral page.
2. Propagation pass of v3.3 and research responses to all documents (section 17.5), together with the product-label change if approved; re-export /x; update CLAUDE.md base-case figures.
3. Research files are checked against sources (decision log 17.7). Refresh the three research Claude Docs from the corrected Markdown in `planning/research/` (friction-permissions, friction-market, name-memo; ids in CLAUDE.md), re-export them to /x. Raise the WFR training line (₹26,100 a seat) in the next model run.
4. Next deep dives: route dossiers on private land and estates for monsoon pilots; climbing-school and Ayurveda partner long-list; demand test design (interviews, waitlist with a free database).
5. App: keep extending the spec; build starts September 2027.

## Waiting on the founder
- The two answers in Next 1; the name decision by 28 Feb 2027.
- Optional spend (breaks zero budget): register anapana.in, mauna.in, dahara.in (all free on 14 Dec 2026; about ₹2,000–2,500 for three).
- New Resend key (enquiry emails fail: key rejected).
- Native reader for Devanagari, Marathi and Telugu text, including the tagline translations.
- Later: Cloudflare token permissions (Pages, Access, DNS) if the library moves behind an email login.

## Working rules
- Decision log first, then every affected document, then re-export /x (CLAUDE.md "Shared documents").
- Helpers: Sonnet for mechanical work (exports, republishing, tests, data pulls); Opus for analysis, writing and design; Fable only for hard judgement calls. Each gets a narrow brief; this thread checks the result before reporting.
- Before long work, schedule a check-in about 5 hours ahead (send_later) in case a usage limit stops the session; cancel it when done.
