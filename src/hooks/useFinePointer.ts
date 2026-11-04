import { useIsTouch } from './useIsTouch'
import { useReducedMotion } from './useReducedMotion'

/** Desktop-style pointer effects (tilt, magnetic, cursor ring) only when motion is welcome. */
export function useFinePointer(): boolean {
  const touch = useIsTouch()
  const reduced = useReducedMotion()
  return !touch && !reduced
}
