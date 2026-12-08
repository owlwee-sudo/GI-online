# GI-online

Website for the **GI Open House**, live at **gi-spsm.com**.

- Visitor site: four pages (Home, OpenHouse, About, FAQ) built from the Figma file "GI web" (page: Landing GI), in English and Thai. Plain HTML/CSS/JS, no build step.
- Registration API with seat limits per session; visitors get a 6-letter check-in code
- Staff page at `/admin` for check-in by code, a search table and CSV export

Built on Cloudflare Workers (static assets) + D1 (database).

## Edit the content

Almost everything visitors read lives in **`public/content.js`**: event date, about text, schedule, sessions and capacity, booth map and FAQ. Search for `TODO` and replace each placeholder.

The booth map uses a 100 × 60 grid. Each booth has `x, y` (top-left corner) and `w, h` (size).

Headings, page titles and button labels (English + Thai) live in **`public/strings.js`** in the `STR` object. The Thai wording for the new pages was drafted by an AI and should be reviewed by a native speaker.

**Hero background (animated ASCII):** the home hero draws red blood cells as live characters (`public/hero-ascii.js`, from the density map `public/assets/hero-density.webp`). The cells shimmer and breathe, a lens follows the cursor/finger, a click or tap sends a ripple, and it blooms outward on load. It pauses when off-screen, and shows one still frame for visitors who prefer reduced motion. It is set by `data-live` on the hero in `public/index.html`. If it can't start, the page falls back to the still image in `data-media` (`public/assets/hero-ascii.webp`). `/assets/hero-ascii-plant.webp` is an alternative still. Strength is the `opacity` on `.hero-ascii canvas` in `public/site.css`; speeds and sizes are at the top of `frame()` in `hero-ascii.js`.

To make new ones from a photo (needs Python + Pillow: `python3 -m venv .venv && .venv/bin/pip install pillow`):
- still image: `.venv/bin/python tools/make-ascii.py photo.jpg public/assets/new.webp --cols 200 --crop 0.5,0.5,0.9 --mask 0.41 --equalize`
- density map for the live version: add `--density 400` (same options), e.g. `... public/assets/new-density.webp --density 400 --mask 0.41 --equalize`, then point `data-live` at it
(`--mask`/`--equalize` suit round microscope shots; use `--invert` for bright subjects on dark backgrounds. Run with `--help` for the rest.)

## Project layout

```
public/          static site (served as-is)
  index.html     Home        (/)
  openhouse.html OpenHouse   (/openhouse): schedule, registration form + pass, campus map
  about.html     About       (/about)
  faq.html       FAQ         (/faq)
  site.css       all styles (tokens at the top mirror the Figma "GI Zinc Editorial" variables)
  site.js        nav/footer, EN/TH copy, renders content.js, registration + pass, motion
  hero-ascii.js  live animated ASCII hero background (canvas)
  assets/gi-logo.svg  full GI Major SPSM badge (footer; also apple-touch-icon.png)
  assets/gi-mark.svg  orbit symbol only, for small sizes (nav; favicon.svg and favicon.ico put it on a white disc)
  assets/icons/  SVG icons exported from Figma
  assets/photos/ decoration-only photos on the About page (personal photos, NOT of the major, so no alt text or captions; list in DECOR_PHOTOS in site.js)
  content.js     event data: sessions + capacity (read by the server), text, schedule, booths, FAQ
  strings.js     headings, page titles and button labels, English + Thai (STR)
  robots.txt     crawler rules
  admin.html     staff page
  app.js, styles.css   older single-page site, no longer used by any page (safe to delete)
src/index.js     Worker: /api/sessions, /api/register, /api/admin/*, and page routing
src/seo.js       server-filled page text, Thai URLs, search tags, sitemap.xml, llms.txt
migrations/      D1 database schema
wrangler.jsonc   Cloudflare config
```

## Search and AI visibility (SEO / GEO)

`src/seo.js` runs in the Worker. It fills each page's text into the HTML before it is sent (most AI crawlers don't run JavaScript), serves Thai versions under `/th` (`/th/about`, …), adds the canonical, language, social-share and structured-data tags, and builds `/sitemap.xml` and `/llms.txt` from `content.js`. `public/robots.txt` and the share image `public/assets/og.png` are plain files.

- Set `EVENT.startsAt` in `content.js` (for example `2027-01-16T09:00:00+07:00`) once the date is confirmed. Event structured data then appears by itself.
- `contactEmail` is empty, so no Contact link is shown. Add a real address there and the footer link and structured-data email appear.
- A new page needs an entry in `PAGES` (`src/seo.js`), `PAGE_PATHS` (`public/site.js`) and `run_worker_first` (`wrangler.jsonc`).

## Deploy (one-time setup)

The D1 database `gi-openhouse` already exists, and the table is created.

1. Cloudflare dashboard → **Workers & Pages → Create → Import a repository** → pick `GI-online`. Keep the default build settings; the deploy command is `npx wrangler deploy`.
2. In the new Worker → **Settings → Variables and Secrets** → add a **Secret** `ADMIN_KEY` with a long password. This unlocks `/admin`.
3. **Settings → Domains & Routes → Add → Custom domain** → `gi-spsm.com` (and `www.gi-spsm.com`).

After that, every push to `main` redeploys automatically.

**Branch previews:** pushes to other branches are built with `npx wrangler preview`, which uses the `previews` block in `wrangler.jsonc` and a separate database, `gi-openhouse-preview`, so test sign-ups stay out of the live list. A new file in `migrations/` has to be applied to it too: `npx wrangler d1 execute gi-openhouse-preview --remote --file migrations/<file>.sql`. Secrets are separate as well: `/admin` on a preview needs its own `ADMIN_KEY` (`npx wrangler preview secret put ADMIN_KEY`).

## Run locally

```bash
npm install
echo "ADMIN_KEY=dev" > .dev.vars
npx wrangler d1 migrations apply gi-openhouse --local
npm run dev        # http://localhost:8787
```

## API

| Route | What it does |
|---|---|
| `GET /api/sessions` | seats remaining per session |
| `POST /api/register` | creates a registration, returns `{ code }`; errors: `invalid`, `full`, `duplicate` |
| `GET /api/wallet/status` | reports whether Google Wallet and Samsung Wallet secrets are configured |
| `POST /api/wallet/link` | `{ provider, code }` → returns signed Add-to-Wallet URL (`503 not_configured` until secrets are set) |
| `GET /api/admin/registrations[?format=csv]` | all registrations (needs `Authorization: Bearer <ADMIN_KEY>`) |
| `POST /api/admin/checkin` | `{ code }` → marks the registration as checked in |

## Digital Wallets (Google Wallet & Samsung Wallet)

`src/wallet.js` builds signed Add-to-Wallet pass links using native Web Crypto (zero npm dependencies). Until secrets are added below, visitors can copy their pass code or save the PNG pass.

### 1. Google Wallet (Free — GCP Service Account + Google Pay & Wallet Console)
Create an Event Ticket Issuer account in Google Pay & Wallet Console, generate a GCP Service Account JSON key, grant it access to your Issuer ID, and set in `.dev.vars` (local) or `npx wrangler secret put` (production):

- `GOOGLE_WALLET_ISSUER_ID` — Numeric Issuer ID from Google Pay & Wallet Console
- `GOOGLE_WALLET_SA_EMAIL` — Service account email (`...@...iam.gserviceaccount.com`)
- `GOOGLE_WALLET_SA_PRIVATE_KEY` — PKCS#8 RSA private key PEM (`-----BEGIN PRIVATE KEY-----...`, single-line `\n` escapes supported)
- `GOOGLE_WALLET_CLASS_SUFFIX` — Optional class suffix (defaults to `gi_openhouse_2027`)

### 2. Samsung Wallet (Samsung Wallet Partner Portal)
Register an Event Ticket card in the Samsung Wallet Partner Portal and upload your signing certificate (CSR), then set:

- `SAMSUNG_WALLET_PARTNER_ID` — Partner code from Samsung Wallet Partner Portal
- `SAMSUNG_WALLET_CARD_ID` — Registered ticket card ID
- `SAMSUNG_WALLET_CERT_ID` — Signing certificate ID returned by Samsung
- `SAMSUNG_WALLET_PRIVATE_KEY` — Partner PKCS#8 RSA private key PEM matching the uploaded CSR
- `SAMSUNG_WALLET_SAMSUNG_PUBLIC_KEY` — Samsung Wallet encryption public key or X.509 certificate PEM (`-----BEGIN CERTIFICATE-----` or `-----BEGIN PUBLIC KEY-----`)
- `SAMSUNG_WALLET_BASE_URL` — Optional ATW base URL (defaults to `https://a.swallet.link/atw/v3`)

