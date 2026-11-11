// Motion tokens for JS animation. CSS mirrors the enter curve as --ease-enter in globals.css.
// Enters decelerate with EASE_ENTER. Exits accelerate with EASE_EXIT.

export const EASE_ENTER: [number, number, number, number] = [0.22, 1, 0.36, 1]
export const EASE_EXIT: [number, number, number, number] = [0.4, 0, 1, 1]

/** Seconds between staggered items: 60 to 80ms. */
export const STAGGER = 0.07

/** Distance a revealed block rises, in px. */
export const RISE_PX = 24
