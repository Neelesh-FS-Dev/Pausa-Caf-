import { Seo } from '@/components/shared/Seo'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { MenuItem } from '@/components/menu/MenuItem'
import { PdfDownload } from '@/components/menu/PdfDownload'
import { Link } from 'react-router'
import { menuCategories, menuItems } from '@/lib/data/menu'
import { site } from '@/lib/data/site'
import { siteVideos } from '@/lib/data/videos'
import { showPrices } from '@/lib/launch'
import { anyPriceTbc, groupMenu } from '@/lib/menu'
import { BrandVideo } from '@/components/shared/BrandVideo'

export default function Menu() {
  const groups = groupMenu(menuCategories, menuItems)
  const indicative = showPrices(site.launchMode) && anyPriceTbc(menuItems)

  return (
    <>
      <Seo path="/menu" />
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 lg:px-10">
        <SectionHeading
          as="h1"
          title="Coffee, plates & slow afternoons"
          script="Unhurried, always"
        />

        <div className="mt-10 flex justify-center md:justify-end">
          <PdfDownload />
        </div>

        {siteVideos
          .filter((v) => v.placement === 'menu')
          .map((clip) => (
            <BrandVideo
              key={clip.id}
              video={clip}
              mode="click"
              className="mt-14 aspect-video w-full rounded-card"
            />
          ))}

        {/* Category jump links. Sticky on desktop; they scroll sideways on a phone, with the ends faded */}
        <nav
          aria-label="Menu categories"
          className="sticky top-16 z-30 -mx-4 mt-14 bg-paper/95 px-4 py-3 md:top-20 md:mx-0 md:px-0"
        >
          <ul className="flex snap-x gap-2 overflow-x-auto pb-1 [mask-image:linear-gradient(to_right,transparent,#000_1rem,#000_calc(100%-1rem),transparent)] [scrollbar-width:none] md:flex-wrap md:[mask-image:none] [&::-webkit-scrollbar]:hidden">
            {groups.map(({ category }) => (
              <li key={category.id} className="snap-start">
                <a
                  href={`#menu-${category.id}`}
                  className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full border border-ink/30 px-4 text-sm hover:border-ink"
                >
                  {category.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {groups.map(({ category, items }) => (
          <section
            key={category.id}
            id={`menu-${category.id}`}
            aria-labelledby={`menu-${category.id}-title`}
            className="scroll-mt-40 pt-20"
          >
            <h2 id={`menu-${category.id}-title`} className="text-3xl sm:text-4xl">
              {category.label}
            </h2>
            <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-14 sm:gap-x-8 lg:grid-cols-3 lg:gap-x-10">
              {items.map((item) => (
                <MenuItem key={item.id} item={item} />
              ))}
            </ul>
          </section>
        ))}

        {indicative && (
          <p className="mt-20 max-w-md text-base text-ink-muted">
            Prices are indicative until the menu is confirmed.
          </p>
        )}

        <p className="mt-16 max-w-md text-base text-ink-muted">
          Allergies? Tell us when you order.{' '}
          <Link to="/contact" className="inline-block py-3 -my-3 underline underline-offset-4">
            Ask the team
          </Link>
          .
        </p>
      </div>
    </>
  )
}
