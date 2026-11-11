import { useEffect, useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { useFinePointer } from '@/hooks/useFinePointer'

/** A small ring that follows the cursor on desktop. Hidden on touch and under reduced motion. */
export function CursorRing() {
  const ref = useRef<HTMLDivElement>(null)
  const xTo = useRef<((v: number) => void) | null>(null)
  const yTo = useRef<((v: number) => void) | null>(null)
  const enabled = useFinePointer()

  useGSAP(
    () => {
      const node = ref.current
      if (!enabled || !node) return
      xTo.current = gsap.quickTo(node, 'x', { duration: 0.35, ease: 'power3' })
      yTo.current = gsap.quickTo(node, 'y', { duration: 0.35, ease: 'power3' })
    },
    { scope: ref, dependencies: [enabled] },
  )

  useEffect(() => {
    if (!enabled) return
    const move = (e: PointerEvent) => {
      // Shown from the first movement, so it never sits at the page corner before the cursor arrives
      ref.current?.toggleAttribute('data-active', true)
      xTo.current?.(e.clientX)
      yTo.current?.(e.clientY)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [enabled])

  if (!enabled) return null
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/60 opacity-0 mix-blend-difference transition-opacity duration-200 data-[active]:opacity-100"
    />
  )
}
