import { getPhoto } from '@/lib/images'
import { cn } from '@/lib/utils'

interface ArchImageProps {
  photo: string // key under src/assets/photos/
  alt: string // a full descriptive sentence
  caption?: string
  sizes?: string
  priority?: boolean // eager + fetchpriority high. Only for the LCP image.
  arch?: boolean // a curved top, for the few images that carry the brand's arch (default false)
  frame?: boolean // a hairline frame set just outside the image (default false)
  aspect?: string // Tailwind aspect class. Omit it to keep the photo's original proportions.
  className?: string
  frameClassName?: string
}

/**
 * A photo at its original proportions, with rounded corners. Pass `aspect` only where a layout
 * needs a fixed tile (a grid of equal squares); otherwise the photo keeps its own shape.
 */
export function ArchImage({
  photo,
  alt,
  caption,
  sizes = '(min-width: 1024px) 40vw, 90vw',
  priority = false,
  arch = false,
  frame = false,
  aspect,
  className,
  frameClassName,
}: ArchImageProps) {
  const resolved = getPhoto(photo)
  const shape = cn(
    'relative overflow-hidden bg-rose',
    arch ? 'arch' : 'rounded-card',
    frame && 'ring-1 ring-ink/25 ring-offset-[10px] ring-offset-paper',
    frameClassName,
  )

  if (!resolved) {
    if (import.meta.env.DEV) console.warn(`[ArchImage] missing photo: ${photo}`)
    return (
      <figure className={cn('m-0', className)}>
        <div className={cn(shape, aspect ?? 'aspect-[3/4]')} role="img" aria-label={alt} />
        {caption && <figcaption className="mt-3 text-sm text-ink-muted">{caption}</figcaption>}
      </figure>
    )
  }

  const { sources, img } = resolved.picture
  // The photo's own width and height set its box, so nothing is cropped unless a tile asks for it
  const natural = aspect
    ? undefined
    : {
        aspectRatio: `${img.w} / ${img.h}`,
        width: `min(100%, calc(92svh * ${img.w} / ${img.h}))`,
      }
  return (
    <figure className={cn('m-0', className)}>
      <div
        className={cn(shape, aspect)}
        style={{
          ...natural,
          // Never taller than 92% of the screen, so a tile fits a short landscape phone
          maxHeight: '92svh',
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
            className="img-in absolute inset-0 size-full object-cover"
          />
        </picture>
      </div>
      {caption && <figcaption className="mt-3 text-sm text-ink-muted">{caption}</figcaption>}
    </figure>
  )
}
