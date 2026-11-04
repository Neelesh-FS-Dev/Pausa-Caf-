import { useState } from 'react'
import { getPhoto } from '@/lib/images'
import { cn } from '@/lib/utils'

interface ArchImageProps {
  photo: string // key under src/assets/photos/
  alt: string // a full descriptive sentence
  caption?: string
  sizes?: string
  priority?: boolean // eager + fetchpriority high. Only for the LCP image.
  arch?: boolean // default true
  aspect?: string // Tailwind aspect class
  className?: string
  frameClassName?: string
}

export function ArchImage({
  photo,
  alt,
  caption,
  sizes = '(min-width: 1024px) 40vw, 90vw',
  priority = false,
  arch = true,
  aspect = 'aspect-[4/5]',
  className,
  frameClassName,
}: ArchImageProps) {
  const resolved = getPhoto(photo)
  const [loaded, setLoaded] = useState(false)

  if (!resolved) {
    if (import.meta.env.DEV) console.warn(`[ArchImage] missing photo: ${photo}`)
    return (
      <figure className={cn('m-0', className)}>
        <div className={cn('bg-rose', arch && 'arch', aspect, frameClassName)} role="img" aria-label={alt} />
        {caption && <figcaption className="mt-3 text-sm text-ink-muted">{caption}</figcaption>}
      </figure>
    )
  }

  const { sources, img } = resolved.picture
  return (
    <figure className={cn('m-0', className)}>
      <div
        className={cn('relative overflow-hidden bg-rose', arch && 'arch', aspect, frameClassName)}
        style={{
          backgroundImage: `url(${resolved.lqip})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <picture className="absolute inset-0 block size-full">
          {Object.entries(sources).map(([format, srcSet]) => (
            <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
          ))}
          <img
            src={img.src}
            width={img.w}
            height={img.h}
            alt={alt}
            sizes={sizes}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            ref={(el) => {
              if (el?.complete && el.naturalWidth > 0) setLoaded(true)
            }}
            onLoad={() => setLoaded(true)}
            className={cn(
              'absolute inset-0 size-full object-cover transition-opacity duration-700',
              loaded ? 'opacity-100' : 'opacity-0',
            )}
          />
        </picture>
      </div>
      {caption && (
        <figcaption className="mt-3 text-sm text-ink-muted">{caption}</figcaption>
      )}
    </figure>
  )
}
