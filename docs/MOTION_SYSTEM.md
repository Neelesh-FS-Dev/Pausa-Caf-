# PAUSA, motion system

## Principles (brief §46)

Motion is calm and short. Transforms and opacity only; no animated layout properties. Reduced-motion users see the full composition at once.

## Implemented

- **Home banner:** the spec's ring turn: 1.4 s hold, 500 ms turn, cubic-bezier(0.42, 0, 0.58, 1). Paused when the tab is hidden, and resumes on a hold. Reduced motion: no turn, flavours switch every 3 s.
- **Route change:** the outgoing page fades before the next one enters.
- **Reveals:** `RevealOnScroll` and GSAP ScrollTrigger, run once per element.
- **Plates:** a horizontal strip pinned on desktop and scrubbed to scroll. Off under reduced motion, where it becomes a plain swipeable row.
- **Video:** clips load near the viewport and pause when they leave it. Hover clips play silently; the Sound button turns the sound on after a click.
- **Lenis:** smooth scroll on desktop.

## Pausa Day (brief §25)

- Five chapters, stacked and not pinned. Each has its own tone (cream, olive, burgundy) and a photograph. A progress rule fills as the section scrolls, scrubbed to scroll.
- Chapters fade and rise once, when they enter. Reduced motion: no fade, no progress animation.

## Not implemented

- Lighthouse and production-build performance audits (see `QA_REPORT.md`).
