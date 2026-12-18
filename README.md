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

## Deploy: Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase use --add            # pick your Firebase project
VITE_SITE_URL=https://your-domain.example npm run build
firebase deploy --only hosting
```

`BASE_PATH` defaults to `/`, which is what Firebase needs. Set `VITE_SITE_URL` to the final public URL so
social previews and structured data point to the right place (default lives in `.env`).
