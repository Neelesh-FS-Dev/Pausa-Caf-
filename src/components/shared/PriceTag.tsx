import { formatINR } from '@/lib/format'

/** null means the price is not confirmed yet. Shown as TBC rather than a fake number. */
export function PriceTag({ amount }: { amount: number | null }) {
  return (
    <span className="text-base tabular-nums text-ink">
      {amount === null ? 'TBC' : formatINR(amount)}
    </span>
  )
}
