import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Display accent in the spec's chunky face. Use sparingly: one line per section at most. */
export function Script({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('font-display leading-tight text-ink', className)}>{children}</span>
}
