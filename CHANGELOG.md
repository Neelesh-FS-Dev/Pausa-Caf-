# Changelog

## Baseline (start of this update)

Branch `design/de-slop-motion`, at commit `44993d5`. Measured before any change in this update.

| Check                    | Result                                                                                                                                        |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run typecheck`      | pass                                                                                                                                          |
| `npm run lint`           | 0 errors, 1 warning (`src/components/ui/button.tsx`, react-refresh, pre-existing)                                                             |
| `npm run format:check`   | **fail**: 78 files not in Prettier style (pre-existing)                                                                                       |
| `npm test`               | 27 tests in 5 files, pass                                                                                                                     |
| `npm run test:e2e`       | 24 tests, pass after installing the Playwright Chromium build the package expects (1254). Before that, every test failed on a missing browser |
| `npm run build`          | pass, all routes prerendered                                                                                                                  |
| `TODO` strings in `src/` | 71                                                                                                                                            |

## This update

### Fixed

- **Launch guard**: `scripts/check-launch.ts` runs before every build. It fails when `docs/permissions.md`
  disagrees with `site.consent`, when `launchMode` is `open` while a permission is still open, or when the
  site URL or contact endpoint is unset. Checked: pre-launch passes; open with pending items fails.
- **Structured data**: unconfirmed fields (telephone, email, price range, street address, postcode,
  Instagram `sameAs`, site URL) are dropped from `CafeOrCoffeeShop` JSON-LD instead of published as
  placeholders. Opening hours are published only once `site.hoursConfirmed` is true.
- **Open-now status**: never shown in pre-launch. Pre-launch never reads the clock; the hours table says
  "Indicative hours, to be confirmed".
- **Photos without JavaScript**: restored in the earlier pass (`ArchImage`).
- **Scroll on back and forward**: restored to the previous position (in memory, per history entry).
- **Scroll on reload**: restored from sessionStorage once the page is tall enough (e2e tested).
- **White surfaces**: removed around the hero frame, map placeholder, contact panel and footer.
- **Dialog focus**: the lightbox and the mobile menu return focus to the control that opened them.
- **Touch targets**: every link and button measures at least 44 by 44px on phone widths. Footer links,
  the header logo, inline text links, gallery filters and the skip link were enlarged. A test enforces it.
- **Contrast**: the input border and the outline button border were raised to 60% ink, to reach 3:1.
  Every text and background pair in `docs/contrast.md` passes.
- **Visual**: the white frame around plate photos and around the signature drink cards is removed.
  Glassmorphism was not used in these sections; the only blur removed earlier was the modal overlay.
- **Build output**: prerendered HTML no longer carries `127.0.0.1` preload links (earlier pass).
- **Page exit**: the current page fades out (150ms) while the next route loads, then the new page rises in (300ms).
  The route loader veil appears only after 200ms, so a quick navigation shows the fade. Covered by an e2e test.
- **Menu photos**: decorative alt text, since the dish name sits right above each photo (Lighthouse flagged the repeat).
- **Hero preload**: the head preloads the AVIF poster the page actually shows (it preloaded WebP before, so the
  poster downloaded twice). Mobile LCP moved from 4.7s to 4.4s in Lighthouse.

### Added

- `/space` page. The space cards moved here from the story page, which now links to it. The page also
  shows the "before opening" film in loop mode, muted, and an accessibility note that links to `/visit`.
  The space is in the main navigation, the footer and the mobile menu.
- Menu page: category links (sticky on desktop, horizontal scroll on a phone with faded ends), grouped
  sections, and "Prices are indicative until the menu is confirmed" while any price is `TBC` in open mode.
  The PDF control appears only when `site.menuPdfUrl` is set.
- Gallery: the category lives in the URL (`?category=Coffee`) and survives a reload. The barista photo is
  hidden until `site.consent.baristaPhoto` is true.
- Hero (pre-launch only): an "Almost ready" note and a notify signup.
- Home: an events teaser (the next event, or the quiet state).
- Contact form: a reservation block in open mode only (date, time, party size 1 to 12, "More than 12?
  Call us"). Validation: dates before today (IST) are rejected, times must fall inside opening hours, and
  the phone number must be 10 digits with an optional `+91`. A privacy notice (owner wording pending).
- `src/lib/launch.ts`: every launch-mode gate in one place, used by components and tests.
- `src/lib/menu.ts`, `src/lib/gallery.ts`, `src/lib/events.ts`, `src/lib/placeholder.ts`: small pure helpers
  with unit tests.
- `VITE_LAUNCH_MODE` override, read in `site.ts` (default `pre-launch`). It exists so the open-mode e2e run
  can build without editing the file. The one-line default in `site.ts` still controls production.
- `docs/permissions.md` (permission register), `docs/contrast.md` (generated by `scripts/contrast.ts`).
- Tests: launch gates in both modes; reservation, phone and IST date rules; structured data; route metadata;
  menu grouping; gallery consent; upcoming events; video size budgets (`scripts/videoBudget.test.ts`).
- E2E: axe-core on every route (serious and critical violations fail); touch-target check on phones;
  pre-launch and open-mode checks; contact validation and success state (endpoint mocked); lightbox and
  mobile menu focus; gallery URL filter; menu jump links; space navigation; back and forward scroll;
  reduced motion; no-JavaScript rendering of every route; a responsive matrix (320 to 1440px, including
  360 landscape) with a no-horizontal-scroll check and screenshots in `tests/screenshots/`.

### Changed

- Reveal stagger and rise values, card radius, easing tokens, and hover behaviour (earlier pass).
- Prettier applied across the repository (`format:check` now passes). This is mechanical formatting only.
- Testimonial placeholders show in development only, with a `TODO` note. Production hides the section.
- The dumplings plate shows its `TODO` note in development only.
- The 404 page links to Visit as well as the home page and the menu.
- Playwright: dedicated ports (4183 and 4184) and `reuseExistingServer: false`. Another local server on
  port 4173 had been answering for this app, so the first runs tested the wrong site.

### Verification (final tree)

- `npm run typecheck`, `npm run format:check`: pass.
- `npm run lint`: 0 errors, 1 pre-existing warning.
- `npm test`: 81 tests in 13 files, pass.
- `npm run build`: pass, all 8 routes prerendered, no localhost references, launch guard passes.
- `npx tsx scripts/contrast.ts`: 14 pairs, all pass.
- `npm run test:e2e` (pre-launch): 146 passed, 0 failed.
- `npm run test:e2e:open` (open): 146 passed, 0 failed.
- Touch targets: measured with a script at 390px across 8 routes, 0 undersized controls.
- Lighthouse (mobile, simulated): accessibility, best practices and SEO are 100 on /, /menu and /gallery. Performance
  is 73 to 76, and LCP is 4.5 to 5.2s against the 2.5s target. Unthrottled, the home page is at LCP 0.5s. See the
  README for what was ruled out.

### Known gaps

- Menu data has 19 items, not the 12 the brief mentions. Every item is still a placeholder.
- The brief's Story page copy, the visit landmarks and transport notes, the footer contact details and the
  opening hours are still `TODO` text, and show on the public site until the owner supplies them.

### TODO count

The count rose from 71 to 84. The increase is intentional:

- Owner-facing placeholders added: the privacy notice (`content.ts`), the barista consent flag and the hours
  confirmation flag (`site.ts`), and the development-only notes for the placeholder reviews and the
  dumplings photo (`TestimonialCarousel.tsx`, `Plates.tsx`).
- The TODO convention itself, mentioned in new test fixtures (`placeholder.test.ts`, `seo.test.ts`,
  `routes.test.ts`), in the new helper's doc comment, in `check-launch.ts`, and in `docs/permissions.md`.

Each one is listed in the README's closing list, or is the convention itself.
