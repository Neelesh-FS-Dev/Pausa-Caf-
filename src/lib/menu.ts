import type { MenuCategory, MenuItem } from '@/types'

export interface MenuGroup {
  category: MenuCategory
  items: MenuItem[]
}

/** Items grouped in the category order given. Categories with no items are left out. */
export function groupMenu(categories: MenuCategory[], items: MenuItem[]): MenuGroup[] {
  return categories
    .map((category) => ({ category, items: items.filter((i) => i.category === category.id) }))
    .filter((g) => g.items.length > 0)
}

/** True while any price is still TBC, so the menu can say prices are indicative. */
export const anyPriceTbc = (items: MenuItem[]): boolean => items.some((i) => i.price === null)
