import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { site } from '@/lib/data/site'

export function PdfDownload() {
  if (!site.menuPdfUrl) {
    // TODO: add public/menu/PAUSA-menu.pdf and set site.menuPdfUrl
    return (
      <Button variant="outline" disabled aria-describedby="pdf-note">
        <Download aria-hidden="true" />
        Menu PDF
        <span id="pdf-note" className="sr-only">
          The printable menu is coming soon.
        </span>
      </Button>
    )
  }
  return (
    <Button variant="outline" asChild>
      <a href={site.menuPdfUrl} download>
        <Download aria-hidden="true" />
        Download the menu (PDF)
      </a>
    </Button>
  )
}
