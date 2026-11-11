import { useRef, type PointerEvent, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { useFinePointer } from '@/hooks/useFinePointer'
import { cn } from '@/lib/utils'

/** Pulls a primary CTA gently toward the cursor. Fine pointers only. */
export function MagneticButton({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const xTo = useRef<((v: number) => void) | null>(null)
  const yTo = useRef<((v: number) => void) | null>(null)
  const enabled = useFinePointer()

  useGSAP(
    () => {
      const node = ref.current
      if (!enabled || !node) return
      xTo.current = gsap.quickTo(node, 'x', { duration: 0.4, ease: 'power3' })
      yTo.current = gsap.quickTo(node, 'y', { duration: 0.4, ease: 'power3' })
    },
    { scope: ref, dependencies: [enabled] },
  )

  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    const node = ref.current
    if (!enabled || !node || !xTo.current || !yTo.current) return
    const r = node.getBoundingClientRect()
    xTo.current((e.clientX - r.left - r.width / 2) * 0.25)
    yTo.current((e.clientY - r.top - r.height / 2) * 0.25)
  }

  const onLeave = () => {
    xTo.current?.(0)
    yTo.current?.(0)
  }

  return (
    <span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn('inline-block', className)}
    >
      {children}
    </span>
  )
}
