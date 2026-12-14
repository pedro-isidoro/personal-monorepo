import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { useEffect, useRef, useState } from 'react'
import { useT } from '../../i18n'

GlobalWorkerOptions.workerSrc = workerUrl

/** Largura máxima de uma página na tela (≈ A4 a 96 dpi). */
const MAX_PAGE_WIDTH = 816

type Status = 'loading' | 'ready' | 'error'

/**
 * Pré-visualização de um PDF desenhada com o pdf.js, página por página, em canvas.
 * Funciona também no celular, onde muitos navegadores não exibem PDF embutido.
 */
export function PdfPreview({ url, label }: { url: string; label: string }) {
  const listRef = useRef<HTMLOListElement>(null)
  const [status, setStatus] = useState<Status>('loading')
  const { resume: text } = useT()
  const pageLabel = text.page

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    let cancelled = false
    const task = getDocument({ url })

    ;(async () => {
      try {
        const pdf = await task.promise
        const cssWidth = Math.min(list.clientWidth, MAX_PAGE_WIDTH)
        const ratio = Math.min(window.devicePixelRatio || 1, 2)
        for (let n = 1; n <= pdf.numPages; n++) {
          const page = await pdf.getPage(n)
          if (cancelled) return
          const viewport = page.getViewport({ scale: (cssWidth / page.getViewport({ scale: 1 }).width) * ratio })
          const canvas = document.createElement('canvas')
          canvas.width = Math.floor(viewport.width)
          canvas.height = Math.floor(viewport.height)
          canvas.className = 'block h-auto w-full'
          canvas.setAttribute('role', 'img')
          canvas.setAttribute('aria-label', pageLabel(label, n, pdf.numPages))
          await page.render({ canvas, viewport }).promise
          if (cancelled) return
          const item = document.createElement('li')
          item.className = 'mx-auto w-full max-w-[51rem] border border-line bg-white shadow-soft'
          item.append(canvas)
          list.append(item)
          if (n === 1) setStatus('ready')
        }
      } catch {
        if (!cancelled) setStatus('error')
      }
    })()

    return () => {
      cancelled = true
      void task.destroy()
      list.replaceChildren()
    }
  }, [url, label, pageLabel])

  return (
    <div className="pt-4">
      {status === 'loading' && <p className="py-10 font-mono text-xs text-ink-muted">{text.loading}</p>}
      {status === 'error' && (
        <p role="alert" className="py-10 text-sm text-ink-muted">
          {text.error}
        </p>
      )}
      <ol ref={listRef} aria-label={label} className="space-y-4" />
    </div>
  )
}
