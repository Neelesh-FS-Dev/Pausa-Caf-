import { createContext, useContext } from 'react'
import type Lenis from 'lenis'

export const LenisContext = createContext<Lenis | null>(null)

/** The smooth-scroll instance, or null under reduced motion. Pause it inside modals. */
export const useLenis = (): Lenis | null => useContext(LenisContext)
