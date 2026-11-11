import { cn } from '@/lib/utils'

interface LogoProps {
  variant?: 'full' | 'wordmark' // wordmark only when space is tight
  animate?: boolean // arch draws itself (CSS, respects reduced motion)
  className?: string
}

/** Arch with a vine and the PAUSA wordmark. Inline SVG, so it takes the current text colour. */
export function Logo({ variant = 'full', animate = false, className }: LogoProps) {
  return (
    <svg
      role="img"
      aria-label="PAUSA"
      viewBox={variant === 'full' ? '0 0 120 164' : '0 0 160 40'}
      className={cn('h-auto text-current', animate && 'arch-draw', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      {variant === 'full' && (
        <g>
          <path pathLength={1} d="M20 110V52a40 40 0 0 1 80 0v58" />
          <path pathLength={1} d="M60 120V62" />
          <path
            pathLength={1}
            d="M60 96c-14-4-18-14-14-24 12 2 16 10 14 24z"
            fill="currentColor"
            stroke="none"
            opacity="0.9"
          />
          <path
            pathLength={1}
            d="M60 84c12-4 18-12 15-22-11 2-16 10-15 22z"
            fill="currentColor"
            stroke="none"
            opacity="0.6"
          />
          <path pathLength={1} d="M10 130h100" />
        </g>
      )}
      <text
        x={variant === 'full' ? 60 : 0}
        y={variant === 'full' ? 156 : 31}
        textAnchor={variant === 'full' ? 'middle' : 'start'}
        fill="currentColor"
        stroke="none"
        fontFamily="var(--font-sans)"
        fontSize={variant === 'full' ? 13 : 27}
        letterSpacing={variant === 'full' ? 5 : 8}
        fontWeight={500}
      >
        PAUSA
      </text>
    </svg>
  )
}
