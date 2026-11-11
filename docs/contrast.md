# Contrast

Every text and background pair the site uses, computed from the tokens in `src/styles/globals.css` by
`scripts/contrast.ts`. Text needs 4.5:1 (WCAG 2.2 AA, normal text); UI boundaries and focus rings need 3:1.
Alpha layers are blended over the surface they sit on, the way the browser draws them.

| Use                                    | Text         | Background                  | Ratio   | Needs | Result |
| -------------------------------------- | ------------ | --------------------------- | ------- | ----- | ------ |
| Body text, headings                    | ink          | paper                       | 15.10:1 | 4.5:1 | pass   |
| Muted body text, notes                 | ink-muted    | paper                       | 10.07:1 | 4.5:1 | pass   |
| Muted text on card surfaces            | ink-muted    | surface                     | 10.78:1 | 4.5:1 | pass   |
| Ember text: script lines, text links   | ember-deep   | paper                       | 4.99:1  | 4.5:1 | pass   |
| Ember text on card surfaces            | ember-deep   | surface                     | 5.35:1  | 4.5:1 | pass   |
| "Open now" label                       | olive        | paper                       | 4.99:1  | 4.5:1 | pass   |
| Form error messages                    | maroon       | paper                       | 7.92:1  | 4.5:1 | pass   |
| Primary button label                   | paper        | ink                         | 15.10:1 | 4.5:1 | pass   |
| Dietary badge label                    | olive        | surface at 15% over surface | 5.34:1  | 4.5:1 | pass   |
| Status notice text                     | ink          | rose at 40% over surface    | 13.21:1 | 4.5:1 | pass   |
| Lightbox caption (paper at 70% on ink) | paper at 70% | ink at 95% over paper       | 7.27:1  | 4.5:1 | pass   |
| Focus ring against the page            | ink          | paper                       | 15.10:1 | 3:1   | pass   |
| Input border against the field         | ink at 60%   | surface                     | 4.44:1  | 3:1   | pass   |
| Outline button border against the page | ink at 60%   | paper                       | 4.34:1  | 3:1   | pass   |

Note: brand ember (#D9793A) is for shapes and decoration only. On cream it reaches about 2.7:1, so it never carries text.

## Tokens

- `--paper`: #F5EFE4
- `--ink`: #1E1A17
- `--ink-muted`: #3F3832
- `--olive`: #5E6B4A
- `--sage`: #A9B88F
- `--rose`: #D9B9B0
- `--maroon`: #7A2E4A
- `--ember`: #D9793A
- `--ember-deep`: #A24F1F
- `--matcha`: #A8C97A
- `--surface`: #FBF7EF
