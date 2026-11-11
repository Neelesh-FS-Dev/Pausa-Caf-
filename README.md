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

| Command                           | What it does                                                                                                  |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                     | Dev server with hot reload                                                                                    |
| `npm run build`                   | Typecheck, launch guard, production build, sitemap and robots, then prerender each route                      |
| `npm run build:fast`              | Typecheck and production build, no prerender and no launch guard (used by e2e)                                |
| `PRERENDER=false npm run build`   | Same as `build`, but skips the browser prerender step                                                         |
| `npm run preview`                 | Serve the built `dist/` locally                                                                               |
| `npm run typecheck`               | `tsc -b` across the app and the node tooling                                                                  |
| `npm run lint`                    | ESLint (flat config)                                                                                          |
| `npm run format` / `format:check` | Prettier                                                                                                      |
| `npm test`                        | Vitest unit tests (launch gates, contact rules, IST hours, SEO data, menu, gallery, events, video budgets)    |
| `npm run test:e2e`                | Playwright, pre-launch mode, desktop and mobile. Includes axe, focus, scroll, no-JS and the responsive matrix |
| `npm run test:e2e:open`           | The same suite built with `VITE_LAUNCH_MODE=open` (port 4184)                                                 |
| `npm run test:accessibility`      | axe-core only                                                                                                 |
| `npx tsx scripts/contrast.ts`     | Recomputes `docs/contrast.md`; exits 1 if a text pair is below its ratio                                      |
| `npx tsx scripts/check-launch.ts` | The launch guard on its own                                                                                   |
| `npm run videos:encode`           | Re-encode the brand videos from `DATA/` into `public/video/`                                                  |

First-time setup for e2e: `npx playwright install chromium`. The Playwright browser must match the package version.

## Environment variables

Copy `.env.example` to `.env.local`. Every `VITE_` value is public and ends up in the client bundle.

| Variable                | Purpose                                                                                                                                     |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `VITE_SITE_URL`         | Canonical domain, used in canonical tags, OG tags, `sitemap.xml` and `robots.txt`. Required for an open launch                              |
| `VITE_CONTACT_ENDPOINT` | Formspree URL or a `/api/contact` function that accepts JSON POST. Used by the contact form and the newsletter. Required for an open launch |
| `VITE_LAUNCH_MODE`      | `open` builds the open-launch site. Anything else is pre-launch. Defaults to the value set in `src/lib/data/site.ts`                        |
| `PRERENDER`             | `false` skips the Puppeteer prerender step (for example where Chrome cannot be downloaded)                                                  |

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

`site.launchMode` in `src/lib/data/site.ts` is the default (`'pre-launch'` today). `VITE_LAUNCH_MODE` overrides it
for one build. Every gate is in `src/lib/launch.ts`, and each one is tested in both modes.

| Surface                          | `pre-launch`                                | `open`                                        |
| -------------------------------- | ------------------------------------------- | --------------------------------------------- |
| Hero                             | "Almost ready" note and a notify signup     | Main call to action only                      |
| Menu prices                      | Hidden                                      | Shown; `TBC` where unconfirmed, with a note   |
| Reservations                     | Removed from the contact form               | Reservation block (date, time, party 1 to 12) |
| Event booking links              | Removed                                     | Shown                                         |
| Open or closed status            | Never read or shown                         | Shown in the footer and the hours table       |
| Opening hours in structured data | Omitted until `site.hoursConfirmed` is true | Same                                          |

Switching is a one-line change in `site.ts`, then `npm run build`. The build runs `scripts/check-launch.ts` first.
It fails an open build when:

- a permission in `docs/permissions.md` is still `open`,
- a row's status disagrees with its consent flag in `site.consent`,
- `VITE_SITE_URL` or `VITE_CONTACT_ENDPOINT` is unset.

## Accessibility

- axe-core runs on every route in both modes. Serious and critical violations fail the e2e run.
- Every link and button measures at least 44 by 44px on phones (a test enforces it).
- Text and boundary contrast is computed from the palette in `docs/contrast.md`.
- Focus returns to the control that opened the lightbox or the mobile menu.
- With reduced motion, content is visible at once and nothing travels.
- Without JavaScript, every prerendered route shows its heading and every photo.
- Skip-to-content link, one `h1` per page, semantic landmarks, and a route announcer that reads each new page title.
- Focus moves to `<main>` on route change. Focus rings are ink, 2px, with offset.
- Form errors are announced through `aria-live`, and the first invalid field takes focus on submit.
- The ember accent for text is `--ember-deep` (#A24F1F). The brand ember (#D9793A) is for shapes only: about 2.7:1 on cream.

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

## Deployment

Vercel (`vercel.json`) or Netlify (`netlify.toml`). Both build with `npm run build`, publish `dist/`, and rewrite
unmatched routes to `index.html`. Prerendered route files are served first.

Owner steps, in order:

1. Set `VITE_SITE_URL` and `VITE_CONTACT_ENDPOINT` in the host's environment settings.
2. Clear every row in `docs/permissions.md`, and set the matching `site.consent` flag to `true`.
3. Confirm the opening hours, and set `site.hoursConfirmed` to `true` once they are.
4. Set `site.launchMode` to `open` (or `VITE_LAUNCH_MODE=open`), then run `npm run build`. The launch guard
   must pass.
5. Deploy, then submit `https://<domain>/sitemap.xml` to Google Search Console.
6. Work through the closing list below. Anything still open is a known gap for launch.

## Testing

- `npm test`: 81 unit tests. The launch gates in both modes; reservation, phone and IST date rules; structured
  data with placeholders dropped; route metadata lengths; menu grouping; gallery consent; upcoming events; and
  the video size budgets, read from the encoded files.
- `npm run test:e2e` and `npm run test:e2e:open`: the same 156-test suite in each mode. Pre-launch and open
  checks are tagged `@pre-launch` and `@open`. Shared tests run in both.
- Responsive matrix: every route at 320, 360 portrait and landscape, 390, 768, 1024, 1280 and 1440px, with a
  no-horizontal-scroll check. Screenshots land in `tests/screenshots/<mode>/<width>/`.

### Verification results (final tree)

| Check                                            | Result                                              |
| ------------------------------------------------ | --------------------------------------------------- |
| Typecheck                                        | pass                                                |
| Lint                                             | 0 errors, 1 pre-existing warning (`button.tsx`)     |
| Format                                           | pass                                                |
| Unit tests                                       | 81 pass (13 files)                                  |
| Build                                            | pass; 8 routes prerendered; no localhost references |
| Contrast                                         | 14 pairs pass (`docs/contrast.md`)                  |
| E2E, pre-launch                                  | 156 pass                                            |
| E2E, open                                        | 156 pass                                            |
| Touch targets                                    | 0 undersized controls on 8 routes at 390px          |
| Lighthouse, mobile profile, simulated throttling | see below                                           |

Lighthouse (mobile profile, simulated throttling, production preview):

| Route      | Performance | Accessibility | Best practices | SEO | FCP  | LCP  | CLS |
| ---------- | ----------- | ------------- | -------------- | --- | ---- | ---- | --- |
| `/`        | 75          | 100           | 100            | 100 | 3.6s | 4.7s | 0   |
| `/menu`    | 73          | 100           | 100            | 100 | 3.6s | 5.2s | 0   |
| `/gallery` | 76          | 100           | 100            | 100 | 3.6s | 4.5s | 0   |

Performance is below the mobile target (LCP 2.5s). Unthrottled, the home page is at FCP 0.1s and LCP 0.5s, so the gap
is in the slow-device model. Things tried and ruled out: the hero poster is no longer hidden by the hero fade,
the first page is no longer hidden on hydration, the paper grain overlay is not the cause (disabling it leaves FCP
at 3.3s), and the poster preload now matches the AVIF. The remaining suspects are script evaluation (about 0.5s
on the main thread) and style and layout work. Field data on a mid-range phone is the real test.

## Closing TODO list (for PAUSA)

Everything below is a placeholder until confirmed. Grouped by who needs to answer.

**Identity and contact (owner: business)**

- Confirm the café name and legal entity.
- Instagram handle (`site.ts` and the profile link).
- Street address, PIN code, and geo coordinates (for JSON-LD).
- Phone number (display and tel link), WhatsApp number (digits with country code), and public email.
- Price range for JSON-LD (for example ₹–₹₹).
- Domain for `VITE_SITE_URL`.
- Contact endpoint: a Formspree form ID or a `/api/contact` function (`VITE_CONTACT_ENDPOINT`).
- Google Maps place name, embed link and "Get Directions" link.

**Hours and launch (owner: business)**

- Confirm daily hours (currently 11:00 to 23:00, IST).
- Opening date, for the story timeline.
- Switch `launchMode` to `open` on launch day.

**Menu (owner: kitchen)**

- Real names, descriptions, prices and dietary tags for all 19 items. Every current name is a placeholder until confirmed.
- Confirm which items are House favourites.
- Printable PDF menu (`public/menu/PAUSA-menu.pdf`), then set `menuPdfUrl`.

**Story, space and visit (owner: business)**

- Founder story copy, the build narrative, and the four values.
- Space card copy (seating corners, plant wall, outdoor-feel windows).
- Nearby landmarks in Baner and Balewadi, with travel times.
- Cab, auto and two-wheeler notes, and parking.
- Accessibility details: step-free entry, toilets, seating.

**Reviews and events (owner: business)**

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
