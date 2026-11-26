import { HERO_ART, PROP_BOX } from '@/lib/carousel'
import { cn } from '@/lib/utils'

export type PropName = keyof typeof PROP_BOX

/** One prop cropped from the spec's props sheet. Decorative, so it is hidden from assistive tech. */
export function Prop({
  name,
  width,
  rotate = 0,
  className,
}: {
  name: PropName
  width: string
  rotate?: number
  className?: string
}) {
  const [bx, by, bw, bh] = PROP_BOX[name]
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute', className)}
      style={{
        width,
        aspectRatio: `${bw} / ${bh}`,
        transform: rotate ? `rotate(${rotate}deg)` : undefined,
        backgroundImage: `url(${HERO_ART.props})`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: `calc(${width} * 1024 / ${bw}) auto`,
        backgroundPosition: `calc(${width} * -${bx} / ${bw}) calc(${width} * -${by} / ${bw})`,
        filter: 'drop-shadow(0 6px 8px rgba(25, 12, 45, 0.22))',
      }}
    />
  )
}
