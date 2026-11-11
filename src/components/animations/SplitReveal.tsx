import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { STAGGER } from '@/lib/motion'

/** Each line rises from a mask, one after another. Lines are visible without JS or under reduced motion. */
export function SplitReveal({ lines, className }: { lines: ReactNode[]; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return
      gsap.from('[data-split-line]', {
        yPercent: 110,
        duration: 0.8,
        ease: 'power3.out',
        stagger: STAGGER,
      })
    },
    { scope: ref, dependencies: [reduced] },
  )

  return (
    <span ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <span data-split-line className="block">
            {line}
          </span>
        </span>
      ))}
    </span>
  )
}
