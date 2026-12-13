# Anapana website

Static Astro site with GSAP and Lenis motion and a three.js terrain built from real elevation data.

## Run
    npm install
    npm run dev        # http://localhost:4321
    npm run build      # static output in dist/

## Content
- Catalogue, prices, options, passes: `src/data/catalogue.ts` (prices exclude GST; GST rates are the plan's working assumptions).
- Map markers and the Rajgad–Torna route: `src/data/places.ts` (approximate).
- Pages: `src/pages/` (home, journeys and seven product pages, build, practice, place, seva, app, about, enquire, 404).

## Terrain
`npm run bake:terrain` rebuilds `public/terrain/sahyadri.png` and `.json` from AWS open Terrain Tiles (Terrarium encoding). The site never fetches tiles at runtime.

## Photographs (Wikimedia Commons)

Real places use freely licensed photos from Wikimedia Commons (CC0, CC BY, CC BY-SA only).
Credits are recorded in `src/data/photos.json` and shown on `/credits/` and on each image.

```
NODE_USE_ENV_PROXY=1 node scripts/fetch-commons.mjs search   # candidates + contact sheets in media/commons/
# look at media/commons/sheet-*.jpg, then edit media/commons/picks.json  { slot: { title, alt } }
NODE_USE_ENV_PROXY=1 node scripts/fetch-commons.mjs fetch    # writes public/photos/ and src/data/photos.json
```
(`NODE_USE_ENV_PROXY=1` is only needed behind an HTTPS proxy.) Image slots take a photo with
`<Atmos photo="place-rajgad" ... />`; the painted fallback is used when a slot has none.

## Images and clips
Every image slot has a painted, animated fallback (`src/components/art.ts`), so the site is complete with no photos.
Generated atmosphere stills (Cloudflare Workers AI, free tier of 10,000 neurons a day):
1. `CF_ACCOUNT_ID=<account id> NODE_USE_ENV_PROXY=1 npm run media:generate -- --limit=2` to test. The token is read from `CF_API_TOKEN` (in this cloud environment the proxy injects it). Default model `@cf/black-forest-labs/flux-2-klein-4b`, about 156 neurons per still.
2. Options: `--only=key1,key2`, `--force` (regenerate), `--budget=6000` (neuron cap per run), `--dry`, `--model=@cf/...`. Raw takes go to `RAW_DIR` (default `media/generated/`).
3. `npm run build`. Stills swap in from `src/data/media.json`, slowly zoom, and are listed as AI-generated, with the model, on `/credits/`.

Stock photos and clips (Pixabay, free licence, no attribution required but recorded anyway):
1. Set `PIXABAY_API_KEY`. Without it the script exits with a message.
2. `NODE_USE_ENV_PROXY=1 node scripts/fetch-pixabay.mjs search` writes candidates and contact sheets to `media/pixabay/`.
3. Look at `media/pixabay/sheet-*.jpg` and write `media/pixabay/picks.json` (`{ slot: { id, type: "photo"|"video", alt } }`).
4. `NODE_USE_ENV_PROXY=1 node scripts/fetch-pixabay.mjs fetch`. Videos are cut to 6–10 s, ≤1080p, muted MP4 + WebM with a poster (needs ffmpeg).
5. `npm run build`.
Prompts and art direction: `media/prompts.json`. To use commissioned photography instead, put files in `public/media/` and add entries to `src/data/media.json` with `ai: false`.

## Enquiries
`api/enquire.js` is a Vercel function that validates the form and logs each enquiry (visible in Vercel logs). Email or CRM delivery is not configured yet: add a provider and its key as Vercel environment variables before launch.

## Deploy (Vercel)
    npx vercel deploy --prod --token <token>     # first run links or creates the project
Then in Vercel, Project → Settings → Domains, add `anapana.gozaika.in`, and at the DNS provider for gozaika.in create
`CNAME anapana → cname.vercel-dns.com`. HTTPS is issued automatically once DNS resolves.

## Accessibility and motion
Content is readable without JavaScript. `prefers-reduced-motion` turns off smooth scrolling, parallax and the terrain animation (a single still frame is rendered).

## Fonts

Fonts are self-hosted from `public/fonts/`, subset to the characters the site uses
(Fraunces is pinned to the display settings the brand uses: SOFT 100, opsz 144, weight 300–400).
After adding new Devanagari or Telugu text, regenerate them:

```
pip install fonttools brotli
python3 scripts/subset-fonts.py
```
