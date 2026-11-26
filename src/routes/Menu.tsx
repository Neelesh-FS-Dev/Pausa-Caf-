import { Seo } from '@/components/shared/Seo'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { ArchImage } from '@/components/shared/ArchImage'
import { BrandVideo } from '@/components/shared/BrandVideo'
import { OliveSprig } from '@/components/shared/Sprig'
import { PriceTag } from '@/components/shared/PriceTag'
import { PdfDownload } from '@/components/menu/PdfDownload'
import { DietaryBadge } from '@/components/menu/DietaryBadge'
import { menuCategories, menuItems } from '@/lib/data/menu'
import { site } from '@/lib/data/site'
import { siteVideos } from '@/lib/data/videos'
import { showPrices } from '@/lib/launch'
import { anyPriceTbc, groupMenu } from '@/lib/menu'
import { cn } from '@/lib/utils'
import type { MenuItem as MenuItemType } from '@/types'

/** One dish as a bento tile: photo at its own proportions, then name, notes and tags. */
function DishTile({ item, wide }: { item: MenuItemType; wide: boolean }) {
  const price = showPrices(site.launchMode)
  return (
    <li className={cn('glass flex flex-col gap-4 p-4 md:p-5', wide && 'md:col-span-2')}>
      {item.photo ? (
        <ArchImage
          photo={item.photo}
          alt=""
          aspect="aspect-[4/3]"
          sizes="(min-width: 1024px) 30vw, 90vw"
        />
      ) : (
        <div className="flex aspect-[4/3] items-center justify-center rounded-card bg-rose/40">
          <OliveSprig className="h-20 w-auto opacity-70" />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-2 px-1 pb-1">
        {item.featured && <p className="eyebrow text-[0.65rem]">House favourite</p>}
        <h3 className="text-2xl leading-snug">{item.name}</h3>
        {price && (
          <p>
            <PriceTag amount={item.price} />
          </p>
        )}
        {item.description && <p className="text-ink-muted">{item.description}</p>}
        {item.tags.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-2 pt-2" aria-label="Dietary information">
            {item.tags.map((tag) => (
              <li key={tag}>
                <DietaryBadge tag={tag} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  )
}

export default function Menu() {
  const groups = groupMenu(menuCategories, menuItems)
  const indicative = showPrices(site.launchMode) && anyPriceTbc(menuItems)
  const welcome = siteVideos.find((v) => v.placement === 'menu')

  return (
    <>
      <Seo path="/menu" />
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 lg:px-10">
        <header className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading as="h1" title="The menu" script="Coffee, plates & slow afternoons" />
          <div className="lg:pb-2">
            <PdfDownload />
          </div>
        </header>

        <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] xl:gap-16">
          {/* Sidebar: the categories and the welcome film, sized to fit beside the dishes */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav aria-label="Menu categories">
              <p className="eyebrow mb-5 text-[0.65rem]">Categories</p>
              <ul className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0">
                {groups.map(({ category, items }) => (
                  <li key={category.id} className="shrink-0">
                    <a
                      href={`#menu-${category.id}`}
                      className="inline-flex min-h-11 w-full items-center justify-between gap-6 whitespace-nowrap rounded-lg border border-ink/20 px-4 text-sm hover:border-ink lg:border-0 lg:border-b lg:border-line lg:px-0"
                    >
                      <span>{category.label}</span>
                      <span className="text-xs text-ink-muted">{items.length}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {welcome && (
              <div className="mx-auto mt-10 w-full max-w-[15rem] lg:mx-0">
                <BrandVideo
                  video={welcome}
                  mode="click"
                  className="w-full max-w-[15rem] rounded-card"
                  sizes="15rem"
                />
              </div>
            )}
          </aside>

          {/* The dishes: a bento grid per category; the first dish of each category is the wide tile */}
          <div className="min-w-0 space-y-20">
            {groups.map(({ category, items }) => (
              <section
                key={category.id}
                id={`menu-${category.id}`}
                aria-labelledby={`menu-${category.id}-title`}
                className="scroll-mt-32"
              >
                <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
                  <h2 id={`menu-${category.id}-title`} className="text-4xl sm:text-5xl">
                    {category.label}
                  </h2>
                  <p className="text-sm text-ink-muted">
                    {items.length} {items.length === 1 ? 'dish' : 'dishes'}
                  </p>
                </div>
                <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {items.map((item) => (
                    <DishTile key={item.id} item={item} wide={false} />
                  ))}
                </ul>
              </section>
            ))}

            {indicative && (
              <p className="max-w-md text-base text-ink-muted">
                Prices are indicative until the menu is confirmed.
              </p>
            )}
            <p className="max-w-md text-base text-ink-muted">
              Dish notes come from our posts and from guest reviews. Full recipes and ingredient
              lists are added once the kitchen confirms them. Allergies? Tell us when you order.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
