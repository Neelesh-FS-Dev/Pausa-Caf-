import { describe, expect, it } from 'vitest'
import { anyPriceTbc, groupMenu } from './menu'
import type { MenuItem } from '@/types'

const cats = [
  { id: 'coffee' as const, label: 'Coffee' },
  { id: 'pizza' as const, label: 'Pizza' },
  { id: 'desserts' as const, label: 'Desserts' },
]
const item = (
  id: string,
  category: MenuItem['category'],
  price: number | null = null,
): MenuItem => ({
  id,
  category,
  name: id,
  description: '',
  price,
  tags: [],
  featured: false,
})

describe('groupMenu', () => {
  it('keeps the category order and drops empty categories', () => {
    const groups = groupMenu(cats, [
      item('p1', 'pizza'),
      item('c1', 'coffee'),
      item('c2', 'coffee'),
    ])
    expect(groups.map((g) => g.category.id)).toEqual(['coffee', 'pizza'])
    expect(groups[0]?.items.map((i) => i.id)).toEqual(['c1', 'c2'])
  })
})

describe('anyPriceTbc', () => {
  it('is true while any price is not confirmed', () => {
    expect(anyPriceTbc([item('a', 'coffee', 200), item('b', 'coffee', null)])).toBe(true)
    expect(anyPriceTbc([item('a', 'coffee', 200)])).toBe(false)
  })
})
