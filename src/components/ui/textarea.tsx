import * as React from 'react'
import { cn } from '@/lib/utils'

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<'textarea'>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'min-h-32 w-full rounded-card border border-ink/60 bg-surface px-5 py-3 text-base text-ink placeholder:text-ink-muted/70 transition-colors focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink aria-invalid:border-maroon',
        className,
      )}
      {...props}
    />
  ),
)
Textarea.displayName = 'Textarea'
