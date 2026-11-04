import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Handwritten accent. Use sparingly: one line per section at most. */
export function Script({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn('font-display text-ember-deep leading-tight', className)}>{children}</span>
  )
}
