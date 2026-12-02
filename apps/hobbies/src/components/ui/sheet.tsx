import { Dialog as SheetPrimitive } from 'radix-ui'
import type { ComponentProps } from 'react'
import { useDialogFocus } from '@personal/shared/hooks/use-dialog-focus'
import { cn } from '@personal/shared/lib/utils'

/*
 * Sheet do shadcn/ui: gaveta lateral no desktop, tela cheia no celular.
 * Aparência e animação ficam no CSS (.scrim, .drawer).
 */

function Sheet(props: ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetClose(props: ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetContent({ className, children, ...props }: ComponentProps<typeof SheetPrimitive.Content>) {
  const focus = useDialogFocus()
  return (
    <SheetPrimitive.Portal data-slot="sheet-portal">
      <SheetPrimitive.Overlay data-slot="sheet-overlay" className="scrim" />
      <SheetPrimitive.Content {...focus} data-slot="sheet-content" aria-describedby={undefined} className={cn('drawer', className)} {...props}>
        {children}
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  )
}

function SheetTitle(props: ComponentProps<typeof SheetPrimitive.Title>) {
  return <SheetPrimitive.Title data-slot="sheet-title" {...props} />
}

export { Sheet, SheetClose, SheetContent, SheetTitle }
