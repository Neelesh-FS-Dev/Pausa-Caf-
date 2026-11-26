# PAUSA, QA report

Run on the final code, after the last changes in this pass.

## Results

| Check                                                                                                            | Result                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `npx tsc -b` (typecheck)                                                                                         | Pass                                                                                                                |
| `npx eslint src e2e`                                                                                             | Pass, no warnings                                                                                                   |
| `npx vitest run` (unit and budget tests)                                                                         | 92 passed, 0 failed                                                                                                 |
| `npx playwright test --grep-invert @open` (end-to-end, pre-launch)                                               | 156 passed, 0 failed, 76 skipped (open-mode tests)                                                                  |
| `VITE_LAUNCH_MODE=open npx playwright test --grep @open` (end-to-end, open launch)                               | 8 passed, 0 failed                                                                                                  |
| Media size check (every photo and video frame, every route, six viewports from 1920×1080 to 390×844 and 844×390) | 0 frames wider or taller than the viewport; no horizontal scroll                                                    |
| Touch targets (phone, every route)                                                                               | 0 links or buttons under 44 px                                                                                      |
| axe-core, home page, desktop and phone (WCAG 2.0/2.1/2.2 A and AA)                                               | 0 serious or critical violations                                                                                    |
| Visible placeholder text (`TODO`) on every route                                                                 | 0                                                                                                                   |
| Sound toggle on the hover clips                                                                                  | Verified in a browser: hover plays silently, the Sound button turns the audio on, and playback continues with sound |

## Fixed in this pass

- Navigation: the bar now has a visible rule and a shadow when scrolled, and sits above the home banner.
- Plates: every tile is one frame size (4:5), capped at 92% of the screen height.
- Dish grid on phones: fixed one-column track, so photos can't widen the page.
- Footer: a compact band, with the props kept at the corners.
- Visit page: rebuilt around cards, the framed photos, and a map.
- Testimonial buttons, footer links and Experience links: at least 44 px.
- Burgundy section text: contrast raised to pass axe.
- End-to-end labels: updated to "The Experience" and "The Menu".

## Not done

- **Lighthouse** (home page, production build, mobile simulation): Performance 59, Accessibility 100, Best Practices 100, SEO 100. The brief targets 90+ for performance and an LCP of 2.5 s or less. The measured LCP is 26.3 s. The largest element is the home banner's ring image, which loads five bowls and the ring from images.higgs.ai at 650 to 790 KB each. Fixing this means self-hosting and resizing those images, which changes the banner, so it is left for an explicit decision.
- **Reference research** (brief §7, §8): the reference sites were not browsed. See `DESIGN_RESEARCH.md`.
- **Three design passes** (brief §63): one visual pass was done on each changed area. Not a full three-pass review.
- **Tablet at 820 px**: not captured on its own; 768 px and 844 px landscape were checked.
- **Recipes and ingredient lists**: not written, since the brief rules out invented ingredients. The kitchen needs to supply them.
- **Workshop dates, prices and bookings**: none published. The formats are labelled "dates to be announced".
- **Staff photos and clips**: excluded until consent is recorded.
- **Promotional text on some Instagram images and clips**: not removed. The brief asks for these to be avoided.
