import type { DietaryTag } from '@/types'

const LABELS: Record<DietaryTag, string> = {
  veg: 'Veg',
  vegan: 'Vegan',
  'gluten-free': 'Gluten-free',
  jain: 'Jain option',
}

export function DietaryBadge({ tag }: { tag: DietaryTag }) {
  return (
    <span className="inline-flex items-center rounded-full bg-olive/15 px-2.5 py-0.5 text-sm text-olive">
      {LABELS[tag]}
    </span>
  )
}
