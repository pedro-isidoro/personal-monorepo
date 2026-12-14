import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { DialogClose, DialogContent, DialogDescription, DialogTitle } from '@personal/shared/components/dialog'
import { IconButton } from '@personal/shared/components/icon-button'
import { useT } from '@/i18n'
import { cn } from '@/lib/utils'
import { PathLabel } from './PathLabel'

interface DialogPanelProps {
  /** Caminho em mono acima do título (ex.: "public/Profile.pdf"). */
  path: string
  title: string
  description: string
  children: ReactNode
  /** Barra fixa no rodapé, fora da área que rola (ex.: ações). */
  footer?: ReactNode
  className?: string
  bodyClassName?: string
}

/**
 * Moldura dos dialogs do portfólio: tela cheia no celular e janela centralizada a
 * partir do md, com cabeçalho (caminho, título, descrição e fechar), corpo que rola
 * e rodapé opcional. O foco abre no título e volta para quem abriu.
 */
export function DialogPanel({ path, title, description, children, footer, className, bodyClassName }: DialogPanelProps) {
  const t = useT()
  return (
    <DialogContent
      className={cn(
        'fixed inset-0 z-50 flex flex-col bg-surface outline-none data-[state=closed]:animate-[ui-fade-out_150ms_ease-in] data-[state=open]:animate-[ui-fade-in_200ms_ease-out] md:inset-auto md:top-1/2 md:left-1/2 md:max-h-[calc(100dvh-4rem)] md:w-[min(64rem,calc(100vw-4rem))] md:-translate-x-1/2 md:-translate-y-1/2 md:border md:border-line-strong',
        className,
      )}
    >
      <header className="flex items-start justify-between gap-4 border-b border-line px-4 py-3 md:px-6 md:py-4">
        <div className="min-w-0">
          <PathLabel path={path} />
          <DialogTitle data-autofocus tabIndex={-1} className="mt-2 text-h3 font-medium text-ink outline-none">
            {title}
          </DialogTitle>
          <DialogDescription className="mt-1 text-sm text-ink-muted">{description}</DialogDescription>
        </div>
        <DialogClose asChild>
          <IconButton label={t.close} tooltipSide="left">
            <X aria-hidden className="size-4" />
          </IconButton>
        </DialogClose>
      </header>
      <div className={cn('min-h-0 flex-1 overflow-y-auto px-4 pb-6 md:px-6', bodyClassName)}>{children}</div>
      {footer && <div className="border-t border-line px-4 py-3 md:px-6">{footer}</div>}
    </DialogContent>
  )
}
