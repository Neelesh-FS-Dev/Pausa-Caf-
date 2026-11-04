import { Link } from 'react-router'
import { Seo } from '@/components/shared/Seo'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { MenuItem } from '@/components/menu/MenuItem'
import { PdfDownload } from '@/components/menu/PdfDownload'
import { menuItems } from '@/lib/data/menu'
import { siteVideos } from '@/lib/data/videos'
import { BrandVideo } from '@/components/shared/BrandVideo'

export default function Menu() {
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

        {siteVideos.filter((v) => v.placement === 'menu').map((clip) => (
          <BrandVideo key={clip.id} video={clip} mode="click" className="mt-14 aspect-video w-full rounded-[1.5rem]" />
        ))}

        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-14 sm:gap-x-8 lg:grid-cols-3 lg:gap-x-10">
          {menuItems.map((item) => (
            <MenuItem key={item.id} item={item} />
          ))}
        </ul>

        <p className="mt-16 max-w-md text-base text-ink-muted">
          Allergies? Tell us when you order.{' '}
          <Link to="/contact" className="underline underline-offset-4">
            Ask the team
          </Link>
          .
        </p>
      </div>
    </>
  )
}
