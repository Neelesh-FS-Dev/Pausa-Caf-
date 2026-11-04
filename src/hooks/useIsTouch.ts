import { useMediaQuery } from './useMediaQuery'

// True when the primary pointer is coarse (finger). Hover effects and the cursor ring turn off there.
export const useIsTouch = (): boolean => useMediaQuery('(pointer: coarse)')
