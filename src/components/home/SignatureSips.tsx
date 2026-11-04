import { Link } from 'react-router'
import { TiltCard } from '@/components/animations/TiltCard'
import { ArchImage } from '@/components/shared/ArchImage'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { signatureSips } from '@/lib/data/content'

export function SignatureSips() {
  return (
    <section aria-labelledby="sips-title" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-10">
      <SectionHeading
        as="h2"
        title={<span id="sips-title">Poured to slow you down</span>}
        script="made to be savoured"
      />
      <div className="mt-14 grid gap-10 md:grid-cols-3">
        {signatureSips.map((sip) => (
          <TiltCard key={sip.id} className="rounded-[2rem]">
            <article className="h-full rounded-[2rem] bg-surface p-4">
              <ArchImage photo={sip.photo} alt={sip.alt} aspect="aspect-[4/5]" sizes="(min-width: 768px) 30vw, 90vw" />
              <div className="px-2 pb-3 pt-6">
                <h3 className="text-2xl">{sip.name}</h3>
                <p className="mt-2 text-sm text-ink-muted">{sip.description}</p>
                <Link
                  to="/menu"
                  className="mt-4 inline-block text-sm underline underline-offset-4 hover:text-ember-deep"
                >
                  See on the menu
                </Link>
              </div>
            </article>
          </TiltCard>
        ))}
      </div>
    </section>
  )
}
