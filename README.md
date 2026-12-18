# Lohri 2027 · VHPA

Event website for **Lohri 2027**, presented by Vishwa Hindu Parishad America.
Saturday, January 16, 2027 · 5 PM onwards (Central Time) · 2500 County Road 62, Iowa Colony, Texas.

Two pages: the event landing page (`/`) and the festivals page (`/festivals/`).

## Stack

React 19 + TypeScript, Tailwind CSS v4, Vite. Both pages are prerendered to static HTML at build time,
so every event detail is readable without JavaScript; React then hydrates for the interactive parts
(embers, sticky CTA, date-aware pricing, add-to-calendar, mobile menu). All illustrations are original SVG.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
npm run preview    # serve dist/ locally
```

## Where things live

| What | File |
| --- | --- |
| Event facts, registration links, prices | `src/data/event.ts` |
| Festival copy | `src/data/festivals.ts` |
| Date-aware pricing (America/Chicago) | `src/lib/pricing.ts` |
| Add-to-calendar (Google + .ics) | `src/lib/calendar.ts` |
| SEO, social previews, Event structured data | `index.html`, `festivals/index.html` |

Registration links are the destinations of the two QR codes on the official flyer.
Only facts printed on the flyer are used; no end time, menu, parking or schedule is invented.

## Deploy: GitHub Pages

1. Push to `main`.
2. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions** (one-time).
3. The workflow in `.github/workflows/deploy.yml` builds with the right base path and publishes to
   `https://<owner>.github.io/<repo>/`.

## Deploy: Firebase Hosting (main site: https://lohri-2027.web.app)

Every push to `main` deploys automatically via `.github/workflows/deploy-firebase.yml` once the
`FIREBASE_SERVICE_ACCOUNT` repository secret is set:

1. Firebase console → Project settings → Service accounts → **Generate new private key**.
2. GitHub repo → Settings → Secrets and variables → Actions → **New repository secret**,
   name `FIREBASE_SERVICE_ACCOUNT`, value = the whole JSON file.

If the Firebase project ID is not `lohri-2027`, add a repository **variable** `FIREBASE_PROJECT` with the real ID.

Manual deploy from a laptop:

```bash
npx firebase-tools login
VITE_SITE_URL=https://lohri-2027.web.app npm run build
npx firebase-tools deploy --only hosting
```
