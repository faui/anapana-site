# Anapana: project context for Claude sessions

Anapana is a planned luxury adventure-and-practice outfitter in the Sahyadri hills between Mumbai and Pune (India): guided Anapana meditation in every trip, hiking, climbing classes, Ayurvedic treatments, culture, and a later owned tented basecamp. Launch Friday 6 October 2028, worked backward (see `planning/update-v3.md` section 14): groundwork and company in 2027, Gate 0 end January 2028, founder on the ground full time from April 2028, monsoon pilots June–September 2028, basecamp opens October 2030. The founder is CTO and builds the app and website with Claude Code. Budget: zero for now (free tiers only).

## This repository
- The marketing website: Astro static site (GSAP, Lenis, three.js), deployed on Vercel at https://anapana.gozaika.in (Vercel team `team_NAkhZyT8h7dhd1PVj6teXKVd`, project `anapana`).
- `planning/`: source of truth for the business decisions and the model (private repository; contains business and personal details, never publish it). Read `planning/update-v3.md` first (section 0 = verdicts on ideas; 11 = v3.1 assumptions; 12 = Trail Fellows; 13 = app decisions; 14 = current timeline and v3.2 base case). Model: `node planning/model-v32.js` (base case = `{ai:1}`; v3.1 kept for reference). `planning/brand.md` = brand rules. `planning/sources/` and `planning/deck/` = editable sources of the published pages and deck. The deploy script skips `planning/`, so it never reaches Vercel.
- `/x` route: private list of links to all published documents (noindex).

## Published documents (claude.ai artifacts; links always open the latest version)
| Document | URL | Slug |
|---|---|---|
| Business plan | https://claude.ai/artifact/Me9VJ2CBPU2HgsGCPAfzkH | a7268603-ad95-446f-a4b8-085ecd754c52 |
| Launch roadmap and checklist | https://claude.ai/artifact/EngsM6kP24UFEhoe5XPSNm | – (Claude Docs doc) |
| Product catalogue | https://claude.ai/artifact/U8kZsYHagAKGWpKJYvrDWe | dbbbcc96-88b3-4a58-a44d-832933375cff |
| App specification | https://claude.ai/artifact/P2WhHGgopfdNXWNCyY7fai | b25f181b-8fa1-4674-8cd1-78104d6f861b |
| Website specification | https://claude.ai/artifact/DSqvt2qnvAnDZCHhgYTdpj | 64c96966-22f1-42da-97dc-96fb555de140 |
| Financial model (sheet) | https://claude.ai/artifact/81SCyndpY4GnY76TDiTABV | 38bf8133-fe7a-459a-a849-bbc4ebbd5ac4 |
| Model walkthrough | https://claude.ai/artifact/4hFW2xDKeL3zNvNoMJcLmo | 1dea1a63-743a-4d36-92dc-8d0b15eabcda |
| Investor deck | https://claude.ai/artifact/EtFG1LmYUQC916DtZW8NRr | 706e85a8-5023-4464-bf68-6c5e82f7e93d |
| Business idea page | https://claude.ai/artifact/SPXbSrq4urZFnrX44UucNW | cd99af00-3253-4101-ba8a-b71fd2a17b3b |
| Brand kit | https://claude.ai/artifact/DWbSFXuDfo2SecA4ujHA8X | 654f746d-3111-4cfa-9763-e5498ce945d8 |
| Geography scorecard | https://claude.ai/artifact/8LsbtrSKbyZT9DAmNRr99o | 3b76495f-0f21-48ff-af3e-cd47046a41e6 |
| Website preview | https://claude.ai/artifact/CWtrgL273bWwTiZ62Ans6L | – |

When a decision changes, update `planning/update-v3.md` (or add a new section) first, then every affected document, so they never drift apart. Before republishing an artifact, read its live version: the founder may have edited it.

## Base-case figures (v3.2, ₹ lakh)
Pre-launch 2027: −17. Investment 745 (₹7.45 crore, ≈ $850,000); revenue 148 / 636 / 1,499 / 2,605 / 3,483 (2028–32); EBITDA −76 / −64 / 39 / 393 / 654 (19% in 2032); asset-light (no basecamp) ₹3.4 crore; bookings 35% lower ₹9.4 crore; payback 2033.

## Environment and media (cloud sessions)
- Vercel: token saved as a network secret for `api.vercel.com`. Deploy: `NODE_USE_ENV_PROXY=1 node scripts/deploy-vercel.mjs . team_NAkhZyT8h7dhd1PVj6teXKVd anapana --prod` (the Vercel CLI cannot be used: it needs vercel.com, which the network blocks).
- Cloudflare Workers AI (free tier, 10,000 neurons/day): token saved for `api.cloudflare.com`; account `6661e6f579f02ccb7e4d2721af4f2a16`; model `@cf/black-forest-labs/flux-2-klein-4b`. Script: `scripts/generate-media.mjs`.
- Pixabay: key in env var `PIXABAY_API_KEY`; script `scripts/fetch-pixabay.mjs` (search → write `media/pixabay/picks.json` → fetch). Photos and short video loops.
- Wikimedia Commons: real photos of real places (`scripts/fetch-commons.mjs`), credited on `/credits/`.
- Gemini: key works but image models need billing (not used: zero budget).
- Node fetch needs `NODE_USE_ENV_PROXY=1` to use the proxy.

## Rules
- Real forts, caves and named places: real photographs only. AI images only for atmosphere, always labelled AI-generated with the model on `/credits/`.
- No fabricated testimonials, press logos, awards or guest counts.
- Heritage content is respectful and non-political; giving content shows no poverty imagery and no children's photos.
- Plain, short sentences in the brand voice. Prices exclude GST.

## Open items
- Enquiry form emails via Resend once RESEND_API_KEY and ENQUIRY_TO are set in the Vercel project (see api/enquire.js); until then it only logs.
- Map marker positions approximate; Devanagari and Telugu text need a native reader.
