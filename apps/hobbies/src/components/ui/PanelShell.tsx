import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { IconButton } from '@personal/shared/components/icon-button'
import { useT } from '../../i18n'
import { SheetTitle } from './sheet'

interface PanelShellProps {
  kicker: string
  title: string
  onClose: () => void
  children: ReactNode
}

/** Moldura da gaveta: cabeçalho fixo com título e "Fechar", corpo com rolagem própria. */
export function PanelShell({ kicker, title, onClose, children }: PanelShellProps) {
  const t = useT()
  return (
    <div className="flex h-full flex-col">
      <header className="flex items-start justify-between gap-4 border-b border-line bg-bg px-5 py-4 md:px-8">
        <div className="min-w-0">
          <p className="text-xs font-medium tracking-wide text-ink-muted uppercase">{kicker}</p>
          <SheetTitle asChild>
            <h2 className="mt-1 text-2xl md:text-3xl">{title}</h2>
          </SheetTitle>
        </div>
        <IconButton label={t.close} onClick={onClose}>
          <X aria-hidden className="size-5" />
        </IconButton>
      </header>
      <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 md:px-8 md:py-8">{children}</div>
    </div>
  )
}
