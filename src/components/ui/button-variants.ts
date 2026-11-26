import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  // Spec buttons: a tracked label in a square-cornered outline that fills with the ink on hover
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-sans text-sm font-semibold uppercase tracking-[0.2em] transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ink [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'border-2 border-ink bg-transparent text-ink hover:bg-ink hover:text-paper',
        secondary: 'border-2 border-ink bg-ink text-paper hover:bg-transparent hover:text-ink',
        outline: 'border-2 border-ink bg-transparent text-ink hover:bg-ink hover:text-paper',
        ghost: 'text-ink hover:bg-surface/60',
        link: 'text-ink underline underline-offset-4 hover:text-ink/70',
      },
      size: {
        default: 'h-12 px-7',
        sm: 'h-10 px-5 text-xs',
        lg: 'h-14 px-9 text-sm',
        icon: 'size-12',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)
