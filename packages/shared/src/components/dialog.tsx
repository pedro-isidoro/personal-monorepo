import { Dialog as DialogPrimitive } from 'radix-ui'
import type { ComponentProps } from 'react'
import { useDialogFocus } from '../hooks/use-dialog-focus'
import { cn } from '../lib/utils'

/*
 * Dialog do shadcn/ui (Radix). O Radix cuida do foco preso, do fundo inerte,
 * do Esc, do clique fora e do bloqueio de rolagem; modais empilhados fecham um
 * de cada vez. O overlay usa .scrim (styles.css daqui); a aparência e a animação
 * do conteúdo vêm da classe passada pelo app (ex.: .sheet, .recipe-sheet).
 */

export function Dialog(props: ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

export function DialogTrigger(props: ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

export function DialogPortal(props: ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

export function DialogClose(props: ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

export function DialogOverlay({ className, ...props }: ComponentProps<typeof DialogPrimitive.Overlay>) {
  return <DialogPrimitive.Overlay data-slot="dialog-overlay" className={cn('scrim', className)} {...props} />
}

export function DialogContent({ className, children, ...props }: ComponentProps<typeof DialogPrimitive.Content>) {
  const focus = useDialogFocus()
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content {...focus} data-slot="dialog-content" aria-describedby={undefined} className={className} {...props}>
        {children}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}

export function DialogTitle(props: ComponentProps<typeof DialogPrimitive.Title>) {
  return <DialogPrimitive.Title data-slot="dialog-title" {...props} />
}

export function DialogDescription(props: ComponentProps<typeof DialogPrimitive.Description>) {
  return <DialogPrimitive.Description data-slot="dialog-description" {...props} />
}
