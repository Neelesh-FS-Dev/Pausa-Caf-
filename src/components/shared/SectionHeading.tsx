import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  title: ReactNode
  script?: string // tagline accent in the handwritten face
  as?: 'h1' | 'h2'
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  title,
  script,
  as: Heading = 'h2',
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <header
      className={cn(
        'flex max-w-3xl flex-col items-center text-center',
        align === 'center' ? 'mx-auto' : 'mx-auto md:mx-0 md:items-start md:text-left',
        className,
      )}
    >
      {script && <p className="eyebrow mb-6">{script}</p>}
      <Heading className="text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02]">{title}</Heading>
    </header>
  )
}
