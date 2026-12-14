import { ArrowUpRight, FileDown } from 'lucide-react'
import { lazy, Suspense, type ReactElement } from 'react'
import { resumeFor } from '../../content/resume'
import { useT } from '../../i18n'
import { Button } from '@personal/shared/components/button'
import { Dialog, DialogTrigger } from '@personal/shared/components/dialog'
import { useLocale } from '@personal/shared/hooks/use-locale'
import { DialogPanel } from './DialogPanel'
import { ExternalLink } from './ExternalLink'

// O pdf.js só é baixado quando o dialog abre.
const PdfPreview = lazy(() => import('./PdfPreview').then((m) => ({ default: m.PdfPreview })))

/**
 * Currículo em dialog: mostra a pré-visualização do PDF e, no rodapé, as opções de
 * baixar ou abrir em nova aba. O gatilho é o botão passado como filho.
 * O PDF acompanha o idioma escolhido; se o arquivo do idioma não estiver em public/, usa o pt-BR e avisa.
 */
export function ResumeDialog({ children }: { children: ReactElement }) {
  const { locale } = useLocale()
  const { resume: text } = useT()
  const resume = resumeFor(locale, text.downloadName)
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogPanel
        path={`public${resume.url}`}
        title={text.title}
        description={text.description}
        className="md:h-[calc(100dvh-4rem)] md:w-[min(56rem,calc(100vw-4rem))]"
        bodyClassName="bg-surface-2"
        footer={
          <div className="flex flex-wrap items-center justify-end gap-3">
            <Button asChild variant="outline">
              <ExternalLink href={resume.url}>
                {text.openNewTab}
                <ArrowUpRight aria-hidden className="size-4" />
              </ExternalLink>
            </Button>
            <Button asChild>
              <a href={resume.url} download={resume.downloadName}>
                <FileDown aria-hidden className="size-4" />
                {text.download}
              </a>
            </Button>
          </div>
        }
      >
        {resume.fallback && <p className="pt-4 text-sm text-ink-muted">{text.fallbackNote}</p>}
        <Suspense fallback={<p className="py-10 font-mono text-xs text-ink-muted">{text.loading}</p>}>
          <PdfPreview url={resume.url} label={text.label} />
        </Suspense>
      </DialogPanel>
    </Dialog>
  )
}
