# Status and handoff (read after CLAUDE.md)

Updated: 14 Dec 2026 (evening UTC). Update this file at the end of every work block, then commit and push. A new session needs only CLAUDE.md, this file and the decision log (`planning/update-v3.md`).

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
