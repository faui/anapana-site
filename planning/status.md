# Status and handoff (read after CLAUDE.md)

Updated: 15 Dec 2026 (early UTC). Update this file at the end of every work block, then commit and push. A new session needs only CLAUDE.md, this file, the decision register (`src/data/decisions.json`, shown at https://anapana.gozaika.in/y/) and the decision log (`planning/update-v3.md`).

## Core tenets (every thread follows these; they are not reopened)

### 1. The quality bar
- **Uncompromised quality. Quiet comfort.** (STRA-16, founder, 14 Dec 2026.) Execution is judged against the best small outfitters in the world (the standard of Aman, Wilderness, Mountain Lodges of Peru, Butterfield & Robinson), not against Indian trek operators. The comfort is quiet: a good bed, a hot shower, a dry room, a fine table; no opulence, and we never call ourselves luxury. Everything that represents the business meets that bar: trips, documents, the website, the app, emails, even a spreadsheet the founder shares.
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
- **Handoff line (STRA-21):** every closing message of a task ends with "Thread: safe to start a new one" or "Thread: continue here", with the reason. Safe means everything is committed and pushed to main, this file is updated, no helper is still running, no scheduled check-in is left for the thread, and the latest deploy succeeded (or no site file changed). A new thread needs only CLAUDE.md, this file, /y and the decision log; continuing after compaction keeps less detail than a fresh start from this file.

### 4. Managing /y (the decision register)
- **File:** `src/data/decisions.json` is the permanent archive of every decision, in git. Protocol details: `planning/decisions-protocol.md`.
- **Ids:** AREA-nn, AREA one of STRA, PROD, FINA, LEGL, OPER, TEAM, BRND, SITE, APPS, ARCH, CAMP, MKTG; nn the next serial in that area. Ids are never reused or renumbered.
- **Score (importance and urgency together):** 0 blocks work now · 1 blocks soon · 2 needed this quarter · 3 needed before Gate 0 · 4 useful · 5 least critical. Re-score pending items at every work block; a due date that passes without an answer moves the score down by one (more urgent) and is flagged in this file.
- **Recording an answer:** the founder answers by id (in chat, or by editing the entry). The thread sets status "decided", the decided date, the decision text and reason, then propagates (protocol step 4). Delegated calls (owner "claude") are recorded the same way, so the founder can overrule them by id.
- **/y is private by obscurity, like /x:** noindex, not linked from the site. No personal details in the register: business wording only, with links to the documents.

## Where things stand
- **Practice at the centre (14 Dec 2026, decision log §19).** Founder's second note answered: one centre (steady attention, through the breath) and three supports (the walk, the table, the land and its stories). Mission and positioning line "Practice at the centre. The land as the teacher." adopted by the founder (STRA-15, supersedes STRA-13); movement stays as how we practise (all of STRA-13 kept). Price tier held (STRA-17: nothing overnight below ₹13,500 a night; "affordable" answered by format); tenet 1 is now "Uncompromised quality. Quiet comfort." (STRA-16, founder). Halo and contrast (STRA-18): "At the estates you are treated inside the gate. With us you are taught outside it." Practice never priced; free entry, paid depth (PROD-25, PROD-28 pending, MKTG-06). House table vegetarian and alcohol-free (PROD-26). Basecamp in garden cottages, same date, gate and budget (CAMP-05). No timeshare or multi-year products (FINA-12); founding credits only if counsel clears (FINA-13 pending). Holds within 365 days (OPER-06); Gate 0 holds re-cut accordingly (STRA-20 supersedes STRA-14: camp and Crossing interest as named sign-ups with no money). Analysis: `planning/research/positioning-v4.md`, `positioning-facts.md`, `constraints-competition.md`.
- **Catalogue staged (PROD-29):** five stages with revenue and proof thresholds (§19.4; scores of 81 elements in `planning/research/catalogue-scoring.md`). Cut: Schools, Paddle and Pedal, Seasonal reset, Potli, Ayurveda reset focus, Sanskrit course, Wellbeing Card. Gate B2 before the basecamp build (STRA-19 pending, default yes). Private departures from 8 (OPER-07).
- **Base case is model v3.5** (`planning/model-v35.js`, FINA-11, §19.5, figures in CLAUDE.md): investment ₹9.13 crore (about $1.04 million), 2032 EBITDA ₹5.79 crore (18%), payback 2033; head teacher and kitchen lead added (TEAM-04). Downsides are worse than v3.4 (fixed people): bookings 35% lower, no payback by 2040; Journeys and Teams at half, payback 2036.
- **Name: rename decided by the founder (BRND-09).** "Anapana" stays the working name until BRND-13 (shortlist Bhuma, Nivata, Mauna, Dahara; `planning/research/name-sanskrit.md`; decide by 28 Feb 2027). Product labels without the name adopted (BRND-11).
- **Propagation pass of 14–15 Dec 2026** (§19.7): business plan and idea page (with explicit constraints, competition and the halo section), catalogue, website and website spec, financial model sheet, walkthrough, deck, roadmap, counsel questions (L28–L32), app spec, brand kit and brand.md, Sahyadri re-evaluation figures; three new documents on /x (positioning review, catalogue scoring, name shortlist).
- **Earlier (14 Dec, §18):** Sahyadris held at 6.53 with Gate 0 reopen triggers (STRA-12 pending); First Rope the only climbing; the Line; season plan. Decision register live at /y (~130 entries). Website: endless-stillness ring, Out / In / Whole पूर्ण, no Telugu. Vercel ignore step fixed (builds when the previous deploy's commit is outside the shallow clone).
- Brand: "Go out to go in."; One breath wordmark; breath 4 s in, 2 s still, 6 s out. Network unrestricted; borrowed dev keys may be reused. Permissions: repo `.claude/settings.json`.

## Next (in order)
1. Founder's answers on /y, most urgent first (STRA-15 and STRA-16 adopted 14 Dec 2026): BRND-13 the name (stories by 31 Jan, decide 28 Feb 2027), SITE-07 Resend key, STRA-12, FINA-10 (₹1.7 crore), then the rest. Record answers in the register first, then propagate.
2. Small follow-ups: the deck now gives the basecamp breakeven as about 30% occupancy (Gate C still asks 40%); the business plan's digital line is about ₹2.2 crore (model v3.5); the counsel questions document on /x still carries the founder's personal legal details for the lawyer (founder to decide whether that copy stays on the open /x list). Confirm the Hurun 1.42 lakh figure at source before investors see it; replace the guessed per-departure cost split, head-teacher and kitchen-lead salaries with quotes (31 Aug 2027 and before Gate 0).
3. Deep dives (unchanged): monsoon private-land routes and camp sites (Rajgad–Torna valley); First Rope school quotes; Ayurveda long-list; demand test design (now with the message, stay and house-table cards, MKTG-06); five lodge quotes including simpler, characterful stays (the ₹6,500 lever).
4. Equal-scrutiny research on Rishikesh only if a Gate 0 reopen trigger fires.
5. App: extend the spec (free practice per PROD-28 default); build starts September 2027.

## Waiting on the founder
- Everything pending on https://anapana.gozaika.in/y/ (17 items on 15 Dec 2026). The documents follow each item's recommended default until answered.
- Native reader for Devanagari and Marathi text (SITE-08).

## Working rules
- Commit a new library entry (`src/data/library.ts`) together with its exported pages and `shared-docs.json`, or the Vercel build fails (it did once, c203fd6, 14 Dec 2026).
- Decision log first, then every affected document, then re-export /x (CLAUDE.md "Shared documents").
- Helpers: Sonnet for mechanical work (exports, republishing, tests, data pulls); Opus for analysis, writing and design; Fable only for hard judgement calls. Each gets a narrow brief; this thread checks the result before reporting.
- Before long work, schedule a check-in about 5 hours ahead (send_later) in case a usage limit stops the session; cancel it when done.
