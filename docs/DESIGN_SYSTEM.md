# PAUSA, design system

Tokens live in `src/styles/globals.css`. Components read the tokens, so no colour is hardcoded in a component.

## Colour (brief §13)

| Token                          | Value                       | Use                                  |
| ------------------------------ | --------------------------- | ------------------------------------ |
| `--paper`                      | #F4F0E5                     | Parchment cream: the default field   |
| `--ink`                        | #25231F                     | Espresso ink: text                   |
| `--ink-muted`                  | #5E574D                     | Secondary text                       |
| `--olive` / deep olive         | #384538 / #29362B           | `tone-olive` sections and the footer |
| `--maroon` (burgundy)          | #762F3E                     | `tone-burgundy` sections             |
| `--rose` / `--sage` / `--line` | #D2B28B / #D9D1C1 / #D9D1C1 | Accents, rules                       |

Tones: `.tone-olive` and `.tone-burgundy` swap `--paper` and `--ink` for their section. Light only.

## Type (brief §15)

- Display: Cormorant Garamond (400, 500, italic 400). Fluid headings with `clamp()`.
- Body, navigation, labels: DM Sans (400, 500, 600).
- The home banner alone uses Dela Gothic One and Archivo, as the spec gave them.

## Components

- `.glass`: frosted card for text over photos and tones. Falls back to a solid tint without backdrop blur.
- `.eyebrow`: tracked uppercase label with rules either side.
- `Button`: square-cornered outline that fills with ink on hover; tap targets are at least 44px.
- `ArchImage` / `BrandVideo`: photos and clips at their original proportions, rounded corners, and a frame where a page asks for one. Frames never exceed 92% of the screen height.
- `Prop`: the spec's props (cone, raspberries, blueberries, spoons), cropped from one sheet.

## Motion

See `docs/MOTION_SYSTEM.md`.
