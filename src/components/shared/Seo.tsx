import { Helmet } from 'react-helmet-async'
import { site } from '@/lib/data/site'
import { routeFor } from '@/lib/routes'

interface SeoProps {
  path: string
  title?: string
  description?: string
  jsonLd?: Record<string, unknown>
  preloadImage?: string // hero poster: preload with fetchpriority high
}

/** Per-route title, description, canonical, OG and JSON-LD. Defaults come from src/lib/routes.ts. */
export function Seo({ path, title, description, jsonLd, preloadImage }: SeoProps) {
  const route = routeFor(path)
  const t = title ?? route?.title ?? site.name
  const d = description ?? route?.description ?? site.tagline
  const url = `${site.url}${path === '/' ? '' : path}`
  const image = `${site.url}/og/og-default.jpg`

  return (
    <Helmet>
      <title>{t}</title>
      <meta name="description" content={d} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={t} />
      <meta property="og:description" content={d} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      {preloadImage && (
        <link
          rel="preload"
          as="image"
          href={preloadImage}
          type={preloadImage.endsWith('.avif') ? 'image/avif' : 'image/webp'}
          fetchPriority="high"
        />
      )}
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  )
}
