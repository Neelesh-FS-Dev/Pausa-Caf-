# PAUSA: café and all-day diner, Baner–Balewadi, Pune

A calm, editorial website for PAUSA. Visitors find the café, browse the menu, see the space, watch the
short films, and book or contact the team. Built with Vite, React 18, TypeScript (strict), Tailwind v4,
GSAP, Framer Motion and Lenis.

## Quick start

```bash
npm install
cp .env.example .env.local     # then fill in the values (see below)
npm run dev                    # http://localhost:5173
```

Requirements: Node 20.19 or newer. `ffmpeg` is needed only to re-encode videos (`brew install ffmpeg`).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Typecheck, production build, sitemap and robots, then prerender each route |
| `PRERENDER=false npm run build` | Same, but skips the browser prerender step |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run typecheck` | `tsc -b` across the app and the node tooling |
| `npm run lint` | ESLint (flat config) |
| `npm run format` / `format:check` | Prettier |
| `npm test` | Vitest unit tests (time, menu filter, formatting, video fallbacks) |
| `npm run test:e2e` | Playwright: one smoke test per route, plus video behaviour, on desktop and mobile |
| `npm run videos:encode` | Re-encode the brand videos from `DATA/` into `public/video/` |

## Environment variables

Copy `.env.example` to `.env.local`. Every `VITE_` value is public and ends up in the client bundle.

| Variable | Purpose |
|---|---|
| `VITE_SITE_URL` | Canonical domain, used in canonical tags, OG tags, `sitemap.xml` and `robots.txt` |
| `VITE_CONTACT_ENDPOINT` | Formspree URL or a `/api/contact` function that accepts JSON POST. Used by the contact form and the newsletter |
| `PRERENDER` | `false` skips the Puppeteer prerender step (for example where Chrome cannot be downloaded) |

## Project layout

```
src/
  routes/          one file per page (lazy-loaded from App.tsx)
  components/
    layout/        RootLayout, Navbar, MobileMenu, Footer, RouteLoader, ScrollToTop
    home/          Hero, TaglineMarquee, Philosophy, SignatureSips, Plates, GalleryStrip, ...
    menu/ gallery/ contact/
    animations/    LenisProvider, SplitReveal, RevealOnScroll, Parallax, PageTransition, ...
    shared/        BrandVideo, ArchImage, Logo, SEO, HoursTable, MapEmbed, ...
    ui/            shadcn-style primitives restyled to the palette
  lib/
    data/          everything editable: site.ts, menu.ts, gallery.ts, events.ts, content.ts, videos.ts
    routes.ts      route list, shared by the app, sitemap and prerender
    time.ts        IST helpers (hours, open-now)
    video.ts       video fallback rules (reduced motion, data saver, 2G)
  assets/photos/   brand photography, processed at build (AVIF, WebP, JPEG, LQIP)
public/
  video/           encoded MP4/WebM sources and posters (committed)
  favicon/, favicon.ico, og/, robots.txt
scripts/
  prerender.ts         sitemap, robots, and static HTML per route
  encode-videos.ts     ffmpeg encodes and poster export, with size checks
e2e/                   Playwright tests
```

## Editing content

Almost all copy and data lives in `src/lib/data/`. Nothing else needs to change for a content update.

- **`site.ts`**: name, launch mode, address, hours, phone, WhatsApp, Instagram, map links, PDF menu, contact endpoint.
- **`menu.ts`**: categories and items. Each item has a name, description, price (`null` shows "TBC"), dietary tags, a `featured` flag (House favourite) and an optional photo.
- **`gallery.ts`**: photo, alt text (a full sentence), category and caption.
- **`events.ts`**: upcoming events. An empty list shows the "Quiet for now, but not for long" state.
- **`content.ts`**: taglines, signature sips, plates, Instagram posts, testimonials, story values and timeline, space cards, landmarks, transport notes.
- **`videos.ts`**: one entry per video (see below).

Anything unconfirmed is marked `TODO:`. Search for it with `grep -rn "TODO" src`.

## Launch mode

`site.launchMode` in `src/lib/data/site.ts` is `'pre-launch'` or `'open'`.

- **`pre-launch`** (current): the hero shows the "almost ready" note with a "Notify me" signup, prices are hidden
  (menu items show nothing in the price slot), reservation options are removed from the contact form and events,
  and the open-now status is not shown.
- **`open`**: the full site, with prices, open-now status and reservation options.

Switching is a one-line change, then `npm run build`.

## Video

### Inventory and metadata

`src/lib/data/videos.ts` holds one `SiteVideo` entry per uploaded clip: id, accessible title, description (used as
the transcript), sources (WebM optional, MP4 required), poster, duration, dimensions, `muted`, `loop`, placement
and optional captions. Placements: `hero`, `story`, `plates`, `menu`, `gallery`, `events`.

### Encoding

`npm run videos:encode` reads the raw clips from `DATA/` and writes to `public/video/`:

- H.264 MP4 (baseline, yuv420p, `+faststart`) plus VP9 WebM at 60% of the MP4 bitrate.
- Decorative loops have no audio track (`-an`). The menu film keeps its AAC track.
- Posters are exported as WebP and AVIF from a single frame.
- Each output is checked against the brief's limits: hero under 2.5 MB, clips under 1.2 MB, the film under 8 MB,
  and home first-load video under 4 MB. A failed check exits non-zero, so a bad encode never ships silently.

The script needs `ffmpeg` on PATH. `DATA/` is gitignored because the raw Instagram export contains account metadata.

### Behaviour (`BrandVideo`)

- Modes: `loop` (muted, autoplays in view, pauses out of view), `hover` (mouse hover, or tap on touch), and `click`
  (film or clip, loads on press).
- Source loads only near the viewport (200px margin). Only one loop plays at a time.
- Under `prefers-reduced-motion`, on `saveData`, or on 2G/slow-2G, no video element is created. The poster and
  transcript stay on screen.
- Films and clips with audio never autoplay. Captions are rendered only when a real `.vtt` path is set.

## Photography

Photos live in `src/assets/photos/` and are processed by `vite-imagetools` at build time: AVIF, WebP and JPEG
at three widths for `<picture>`, plus a blurred 32px LQIP. Reference them by path, for example
`getPhoto('sips/matcha.jpg')`, in `ArchImage`.

**Permission:** the photos come from the brand's own Instagram export. Confirm ownership or permission in writing
before launch. The barista photo shows a team member, so get their consent separately.

## SEO and prerender

- Each route gets a title, description, canonical, OG and Twitter tags (`src/lib/routes.ts`, `Seo` component).
- The home and visit pages carry `CafeOrCoffeeShop` JSON-LD. `geo` is added only when the coordinates are set.
- `npm run build` writes `sitemap.xml` from the route list and appends the `Sitemap:` line to `robots.txt`.
- After the Vite build, `scripts/prerender.ts` loads each route in headless Chrome (Puppeteer, reduced-motion
  emulated) and writes its rendered HTML to `dist/<route>/index.html`, so crawlers see content.
- **Trade-off:** the browser step needs Chrome, which Puppeteer downloads on install. Where that is not possible,
  set `PRERENDER=false`. The site still builds and works, but crawlers get the SPA shell and rely on the JavaScript.
  The open-now status is never prerendered, so it cannot go stale in the HTML.

## Accessibility

- Skip-to-content link, one `h1` per page, semantic landmarks, and a route announcer that reads each new page title.
- Focus moves to `<main>` on route change. Focus rings are ink, 2px, with offset.
- Form errors are announced through `aria-live`. The lightbox and mobile menu trap focus, close on Escape, and
  return focus to the trigger.
- Reduced motion turns off every GSAP, Framer and CSS animation. Content is never hidden behind an animation.
- The ember accent for text is `--ember-deep` (#A24F1F), which passes AA on cream. The brand ember (#D9793A) is
  kept for shapes and decorative lines, because it only reaches about 2.7:1 on cream.

## Deployment

Vercel (`vercel.json`) or Netlify (`netlify.toml`). Both build with `npm run build`, publish `dist/`, and rewrite
all unmatched routes to `index.html`. Prerendered route files are served first.

1. Set `VITE_SITE_URL` and `VITE_CONTACT_ENDPOINT` in the host's environment settings.
2. Confirm the `TODO` list below is cleared.
3. Deploy, then submit `https://<domain>/sitemap.xml` to Search Console.

## Testing

- `npm test`: unit tests for hours and IST logic, price formatting, and the video source and reduced-motion
  fallbacks.
- `npm run test:e2e`: one smoke test per route (renders an `h1`, sets the title, logs no console errors),
  plus checks that loops are muted, the film does not autoplay, sources load only near the viewport, and
  reduced motion shows posters only.

## Closing TODO list (for PAUSA)

Everything below is a placeholder until confirmed. Grouped by who needs to answer.

**Identity and contact**
- Confirm the café name and legal entity.
- Instagram handle (`site.ts` and the profile link).
- Street address, PIN code, and geo coordinates (for JSON-LD).
- Phone number (display and tel link), WhatsApp number (digits with country code), and public email.
- Price range for JSON-LD (for example ₹–₹₹).
- Domain for `VITE_SITE_URL`.
- Contact endpoint: a Formspree form ID or a `/api/contact` function (`VITE_CONTACT_ENDPOINT`).
- Google Maps place name, embed link and "Get Directions" link.

**Hours and launch**
- Confirm daily hours (currently 11:00 to 23:00, IST).
- Opening date, for the story timeline.
- Switch `launchMode` to `open` on launch day.

**Menu**
- Real names, descriptions, prices and dietary tags for all twelve items. Current names are placeholders prefixed `TODO:`.
- Confirm which items are House favourites.
- Printable PDF menu (`public/menu/PAUSA-menu.pdf`), then set `menuPdfUrl`.

**Story, space and visit**
- Founder story copy, the build narrative, and the four values.
- Space card copy (seating corners, plant wall, outdoor-feel windows).
- Nearby landmarks in Baner and Balewadi, with travel times.
- Cab, auto and two-wheeler notes, and parking.
- Accessibility details: step-free entry, toilets, seating.

**Reviews and events**
- Real guest reviews (three placeholders), with names and ratings.
- Upcoming events, with dates, times and booking links.

**Photos and video**
- Written permission to publish the brand photos from the Instagram export.
- Permission from the barista shown in the team photo.
- A dedicated dumplings photo (the card currently reuses the comfort-plate still).
- Confirm alt text against the final photos.
- Hero poster at 1600px. Posters are 720px because the source clips are 720px. Re-export the hero from a 1080px source.

**Video**
- Confirm which clips are used where, and drop any that are not.
- Decide whether the welcome film has narration. If so, write the `.vtt` captions and a full transcript, then set `captions` in `videos.ts`.
- Review pacing for the fast teasers (`events-coming-soon` and `events-ready`, about 5 cuts per second). Do not use them as a hero.
- Check `gallery-space-covered` (about 2 cuts per second) and `story-space-build` (about 1.3 cuts per second).
- Confirm the descriptions in `videos.ts` against the final footage.
- Plates strip: prawn, flatbread and dumplings have no clips yet. Add them to `videos.ts` when filmed.

**Testimonials and copy**
- Replace the `TODO` copy in `content.ts` and `Story.tsx` (story intro, build paragraph, space and value copy).
- Confirm the taglines, the philosophy note and the pre-launch wording.
