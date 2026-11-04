import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Arch-topped frame with a thin edge, as on the brand's post cards. */
export function ArchFrame({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('arch overflow-hidden bg-surface p-2', className)}>{children}</div>
}
