import { ArchImage } from '@/components/shared/ArchImage'
import { InstagramIcon } from '@/components/shared/Icons'
import { Button } from '@/components/ui/button'
import { site } from '@/lib/data/site'
import { instagramPosts } from '@/lib/data/content'

/** A static, curated set of posts. Links to the profile. No live API. */
export function InstagramGrid() {
  return (
    <section
      aria-labelledby="instagram-title"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-10"
    >
      <div className="flex flex-wrap items-end justify-center gap-6 text-center md:justify-between md:text-left">
        <div>
          <h2 id="instagram-title" className="mt-3 text-4xl sm:text-5xl">
            Little pauses, on Instagram
          </h2>
        </div>
        <Button asChild variant="outline">
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
            <InstagramIcon className="size-4" />
            Follow @{site.instagram.handle}
          </a>
        </Button>
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
        {instagramPosts.map((post) => (
          <li key={post.id}>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${post.alt}. Opens on Instagram`}
              className="group block overflow-hidden rounded-card"
            >
              <ArchImage
                photo={post.photo}
                alt=""
                arch={false}
                aspect="aspect-square"
                className="transition-opacity duration-200 group-hover:opacity-90 group-focus-visible:opacity-90"
                sizes="(min-width: 768px) 30vw, 45vw"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
