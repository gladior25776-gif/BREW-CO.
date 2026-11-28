# Brew & Co. — Café website (Next.js, static)

Premium white-and-gold site for Brew & Co., Shanthi Nagar, Masab Tank, Hyderabad.
Brewing-machine animation (SVG + CSS), falling beans, steam. No backend, no database.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site -> ./out
```
Node 18.18+ required.

## Edit content (no code needed)
Everything lives in `site.config.json`: tagline, intro, about text, address, hours,
Instagram + Google Maps links, and menu items. To show prices, add a `price` field to each item and print it in `app/page.js`
(menu section).

## Deploy
1. Push this folder to your GitHub repo (`git init && git add . && git commit -m "init" && git push`).
2. On Vercel: **Add New → Project →** pick the repo. Framework is auto-detected as Next.js. Click **Deploy**.
3. After the first deploy, set `"url"` in `site.config.json` to your real domain (used for share previews).

## Structure
- `app/` layout, page, global CSS, favicon (`icon.png`)
- `components/` Nav, Footer, BrewMachine (animation), Beans
- `lib/site.js` reads `site.config.json`
- `public/images/` logo (transparent), boards cutout, gallery photos

## Tweaks
- Brew loop length: `9s` in `app/globals.css` (`.machine ...animation-duration`), keep the `.bar` value in `@keyframes prog` the same.
- Colors: variables at the top of `globals.css`.
- Animations switch off automatically for visitors with "reduce motion" enabled.
