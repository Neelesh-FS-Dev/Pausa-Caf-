import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Script } from './Script'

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
        'max-w-3xl',
        align === 'center' ? 'mx-auto text-center' : 'mx-auto text-center md:mx-0 md:text-left',
        className,
      )}
    >
      <Heading className="text-4xl sm:text-5xl lg:text-6xl">{title}</Heading>
      {script && <Script className="mt-3 block text-2xl sm:text-3xl">{script}</Script>}
    </header>
  )
}
