// Brand photography lives in src/assets/photos/ and is processed by vite-imagetools at build time:
// AVIF, WebP and JPEG at three widths for <picture>, plus a blurred 32px LQIP.
export interface Picture {
  sources: Record<string, string>
  img: { src: string; w: number; h: number }
}

export interface Photo {
  picture: Picture
  lqip: string
}

const ROOT = '/src/assets/photos/'

const pictures = import.meta.glob('/src/assets/photos/**/*.jpg', {
  eager: true,
  import: 'default',
  query: '?w=640;960;1280&format=avif;webp;jpg&as=picture',
}) as Record<string, Picture>

const lqips = import.meta.glob('/src/assets/photos/**/*.jpg', {
  eager: true,
  import: 'default',
  query: '?w=32&blur=6&format=webp&as=url',
}) as Record<string, string>

/** Key is the path under src/assets/photos, e.g. "plates/pizza.jpg". */
export function getPhoto(key: string): Photo | undefined {
  const path = ROOT + key
  const picture = pictures[path]
  const lqip = lqips[path]
  return picture && lqip ? { picture, lqip } : undefined
}
