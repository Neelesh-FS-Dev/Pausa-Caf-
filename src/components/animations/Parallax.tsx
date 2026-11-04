import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

/**
 * Drifts the content between roughly 0.85x and 1.15x scroll speed. The inner layer overhangs
 * the frame by 12% top and bottom, so the drift never shows an edge.
 */
export function Parallax({
  children,
  className,
  strength = 8,
}: {
  children: ReactNode
  className?: string
  strength?: number // percent of the inner layer, 8 is about 0.85x to 1.15x
}) {
  const frameRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced || !frameRef.current || !innerRef.current) return
      gsap.fromTo(
        innerRef.current,
        { yPercent: -strength },
        {
          yPercent: strength,
          ease: 'none',
          scrollTrigger: {
            trigger: frameRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    },
    { scope: frameRef, dependencies: [reduced, strength] },
  )

  return (
    <div ref={frameRef} className={cn('relative overflow-hidden', className)}>
      <div ref={innerRef} className="absolute inset-x-0 h-[124%] -top-[12%] [&>*]:size-full">
        {children}
      </div>
    </div>
  )
}
