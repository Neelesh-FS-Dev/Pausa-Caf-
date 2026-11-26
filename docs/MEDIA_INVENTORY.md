# PAUSA, media inventory

Source: the @pausapune Instagram account's own posts, saved to the Downloads folder (59 files: 39 photos, 20 videos). Other accounts' files in Downloads (farro.pune, enchante_interiors, truedotin) are not used.

## Used on the site

| File (in the project)              | Type  | Original size        | Where                             | Notes                                         |
| ---------------------------------- | ----- | -------------------- | --------------------------------- | --------------------------------------------- |
| `pausa/pizza-table.jpg`            | photo | 1080×1440            | Plates, Experience, Story, Events | Clean, no overlay                             |
| `pausa/flatbread-board.jpg`        | photo | 1080×1440            | Experience                        | Clean                                         |
| `pausa/iced-tea-glass.jpg`         | photo | 1080×1440            | Experience                        | Clean                                         |
| `pausa/iced-coffee-pour.jpg`       | photo | 1080×1440            | Menu, Events, Story               | Clean                                         |
| `pausa/exterior-night.jpg`         | photo | 1080×566 (landscape) | Visit, Experience, Story          | Clean                                         |
| `pausa/platter-table.jpg`          | photo | 1080×1440            | Experience, Story                 | Clean                                         |
| `pausa/matcha-glass.jpg`           | photo | 1080×1440            | Menu, Events, Story               | Clean                                         |
| `pausa/interior-terrace.jpg`       | photo | 1088×1440            | Visit, Experience, Story          | Clean                                         |
| `pausa/interior-chairs.jpg`        | photo | 1088×1440            | Visit, Story                      | Clean                                         |
| `pausa-sign.mp4/.webm` (+ posters) | video | 720×1280, 10 s       | Experience (hover, Sound toggle)  | Sound on request; re-encoded under the budget |
| `glass-logo.mp4/.webm` (+ posters) | video | 720×1280, 12 s       | Experience (hover, Sound toggle)  | Sound on request                              |

## Left out

- **Staff and barista photos and clips:** consent is not recorded (`site.consent.baristaPhoto` is false).
- **Photos or clips with a promotional text overlay**, such as slogans, old hours, and the "We're almost ready" note. The brief asks for these to be avoided.
- **A third-party game parody with that franchise's logo.** Not Pausa's, and not licensed.
- **The 170-pixel profile images** and the unrelated screenshots in Downloads.

## Optimisation

- Photos are served as AVIF and WebP at several widths by `vite-imagetools`, with a low-quality placeholder.
- Clips are H.264 and VP9 at 720×1280, with budgets checked by `scripts/videoBudget.test.ts`.
