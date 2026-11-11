import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { site } from '@/lib/data/site'

/** Shown only once the printable menu exists. Until then the page has no PDF control at all. */
export function PdfDownload() {
  if (!site.menuPdfUrl) return null
  return (
    <Button variant="outline" asChild>
      <a href={site.menuPdfUrl} download>
        <Download aria-hidden="true" />
        Download the menu (PDF)
      </a>
    </Button>
  )
}
