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
- **Re-orientation done (14 Dec 2026, decision log §18).** The Sahyadris were never top of the scorecard (7.09, fifth of 14); after research round 1 they score 6.53, sixth. Held, on the home market, the basecamp route, the founder's network and air links, with four reopen triggers at Gate 0. Positioning is movement and depth. Climbing is one add-on, First Rope, via a partner school (founder's proposal, adopted); the founder takes no role on rock. Walking is the body pillar ("the Line"); menus Body, Mind, Trail, Culture, Comfort; the Crossing is a test (Feb–Apr 2029); season plan adopted. Analysis: `planning/research/sahyadri-revaluation.md` (also a Claude Doc and on /x).
- **Base case is model v3.4** (`planning/model-v34.js`, §18.3, figures in CLAUDE.md): investment ₹8.57 crore (about $970,000), 2032 EBITDA ₹6.27 crore (18%), payback 2033. v3.3 accepted by the founder's 14 Dec instruction to update the documents with the v3 findings.
- **Propagation pass done 14 Dec:** business plan, catalogue, roadmap, app spec, website spec, counsel questions, geography scorecard, financial model sheet (now formula-driven with all v3.3/v3.4 inputs), model walkthrough (calculator ported to v3.4), investor deck, business idea page, brand kit; website catalogue and pages; /x re-exported. The three research docs now carry the checked text.
- **Decision register live at /y** (`src/data/decisions.json`, ~110 entries, ids AREA-nn; protocol `planning/decisions-protocol.md`). Core tenets above.
- **Website:** home page has the endless-stillness ring, pillars Out / In / Whole पूर्ण with new photos, no descender clipping, no Telugu anywhere (font removed). Site languages: English, Hindi, Marathi, Sanskrit.
- **Name:** parked by the founder until the re-orientation is absorbed (BRND-09, due 28 Feb 2027); 17.4 labels not applied.
- Brand: "Go out to go in."; One breath wordmark; breath 4 s in, 2 s still, 6 s out. Network unrestricted; borrowed dev keys may be reused. Permissions: repo `.claude/settings.json`.

## Next (in order)
1. Founder's answers on /y (pending items, most urgent first): BRND-10 quiet guest test (due 15 Jan 2027), SITE-07 Resend key, STRA-12 hold the Sahyadris, SITE-06 domains, then the rest. Record answers in the register first, then propagate.
2. Small follow-ups from the propagation pass: re-run the basecamp unit economics and the deck's 40% occupancy breakeven on v3.4; reconcile the app cost (deck ₹12 lakh first version vs brand.md ₹45 lakh) and the business plan's "app and team about ₹2.0 crore" against the model (about ₹1.7 crore); confirm the Hurun 1.42 lakh figure at source before investors see it; the deck's Stage 1/Stage 2 split (₹3.8 / ₹4.8 crore) is derived, check it against the gates.
3. Deep dives (unchanged): route dossiers on private land and estates for monsoon pilots (now also camp sites in the Rajgad–Torna valley); partner climbing school (First Rope quotes) and Ayurveda long-list; demand test design (interviews, concept cards, waitlist with a free database, refundable holds from Nov 2027).
4. Equal-scrutiny research on Rishikesh only if a Gate 0 reopen trigger fires.
5. App: keep extending the spec; build starts September 2027.

## Waiting on the founder
- Everything pending on https://anapana.gozaika.in/y/ (14 items on 14 Dec 2026). The documents follow each item's recommended default until answered.
- Native reader for Devanagari and Marathi text (SITE-08).

## Working rules
- Decision log first, then every affected document, then re-export /x (CLAUDE.md "Shared documents").
- Helpers: Sonnet for mechanical work (exports, republishing, tests, data pulls); Opus for analysis, writing and design; Fable only for hard judgement calls. Each gets a narrow brief; this thread checks the result before reporting.
- Before long work, schedule a check-in about 5 hours ahead (send_later) in case a usage limit stops the session; cancel it when done.
