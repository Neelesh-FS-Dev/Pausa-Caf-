import { ArchImage } from '@/components/shared/ArchImage'
import { RevealOnScroll } from '@/components/animations/RevealOnScroll'
import { OliveSprig } from '@/components/shared/Sprig'
import { PriceTag } from '@/components/shared/PriceTag'
import { site } from '@/lib/data/site'
import { showPrices } from '@/lib/launch'
import type { MenuItem as MenuItemType } from '@/types'
import { DietaryBadge } from './DietaryBadge'

/** Image-led menu card: arch photo, dish name as the title, then price, description and tags. */
export function MenuItem({ item }: { item: MenuItemType }) {
  const showPrice = showPrices(site.launchMode)
  return (
    <li className="group flex flex-col text-center">
      <RevealOnScroll className="flex flex-1 flex-col text-center">
        <div className="relative">
          {item.photo ? (
            <ArchImage
              photo={item.photo}
              alt={item.name}
              aspect="aspect-[4/5]"
              sizes="(min-width: 1024px) 30vw, 45vw"
              className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
            />
          ) : (
            <div className="arch flex aspect-[4/5] items-center justify-center bg-sage/30">
              <OliveSprig className="h-28 w-auto opacity-70" />
            </div>
          )}
          {item.featured && (
            <span className="absolute left-1/2 top-4 -translate-x-1/2 rounded-full bg-paper/95 px-3 py-1 text-sm text-ember-deep">
              House favourite
            </span>
          )}
        </div>

        <div className="mt-5 flex flex-1 flex-col items-center">
          <h3 className="text-xl leading-snug sm:text-2xl">{item.name}</h3>
          {showPrice && (
            <p className="mt-1">
              <PriceTag amount={item.price} />
            </p>
          )}
          {item.description && (
            <p className="mt-2 max-w-xs text-base text-ink-muted">{item.description}</p>
          )}
          {item.tags.length > 0 && (
            <ul
              className="mt-auto flex flex-wrap justify-center gap-2 pt-4"
              aria-label="Dietary information"
            >
              {item.tags.map((tag) => (
                <li key={tag}>
                  <DietaryBadge tag={tag} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </RevealOnScroll>
    </li>
  )
}
