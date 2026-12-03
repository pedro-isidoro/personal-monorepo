import { ArrowUpRight, FileDown } from 'lucide-react'
import { lazy, Suspense, type ReactElement } from 'react'
import { site } from '../../content/site.config'
import { Button } from '@personal/shared/components/button'
import { Dialog, DialogTrigger } from '@personal/shared/components/dialog'
import { DialogPanel } from './DialogPanel'
import { ExternalLink } from './ExternalLink'

// O pdf.js só é baixado quando o dialog abre.
const PdfPreview = lazy(() => import('./PdfPreview').then((m) => ({ default: m.PdfPreview })))

/**
 * Currículo em dialog: mostra a pré-visualização do PDF e, no rodapé, as opções de
 * baixar ou abrir em nova aba. O gatilho é o botão passado como filho.
 */
export function ResumeDialog({ children }: { children: ReactElement }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogPanel
        path={`public${site.resume.url}`}
        title="Currículo"
        description="Pré-visualização do PDF. Baixe para salvar ou imprimir."
        className="md:h-[calc(100dvh-4rem)] md:w-[min(56rem,calc(100vw-4rem))]"
        bodyClassName="bg-surface-2"
        footer={
          <div className="flex flex-wrap items-center justify-end gap-3">
            <Button asChild variant="outline">
              <ExternalLink href={site.resume.url}>
                Abrir em nova aba
                <ArrowUpRight aria-hidden className="size-4" />
              </ExternalLink>
            </Button>
            <Button asChild>
              <a href={site.resume.url} download={site.resume.downloadName}>
                <FileDown aria-hidden className="size-4" />
                Baixar PDF
              </a>
            </Button>
          </div>
        }
      >
        <Suspense fallback={<p className="py-10 font-mono text-xs text-ink-muted">carregando currículo…</p>}>
          <PdfPreview url={site.resume.url} label="Currículo de Pedro Isidoro" />
        </Suspense>
      </DialogPanel>
    </Dialog>
  )
}
