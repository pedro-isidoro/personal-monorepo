import { Tooltip as TooltipPrimitive } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '../lib/utils'
import { useLook, type Look } from './ui-provider'

const contentLooks: Record<Look, string> = {
  square:
    'z-50 border border-line-strong bg-surface px-2 py-1 font-mono text-xs whitespace-nowrap text-ink shadow-[0_4px_12px_rgb(41_37_36/0.06)] motion-safe:animate-[ui-fade-in_150ms_ease-out]',
  rounded:
    'z-50 rounded-md border border-line-strong bg-surface px-2 py-1 text-xs whitespace-nowrap text-ink shadow-[0_4px_12px_rgb(28_26_22/0.06)] motion-safe:animate-[ui-fade-in_150ms_ease-out]',
}

export function Tooltip(props: ComponentProps<typeof TooltipPrimitive.Root>) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

export function TooltipTrigger({ onFocus, ...props }: ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return (
    <TooltipPrimitive.Trigger
      data-slot="tooltip-trigger"
      onFocus={(event) => {
        onFocus?.(event)
        // Abre no foco de teclado (:focus-visible), não no foco vindo de clique ou de código.
        if (!(event.target as HTMLElement).matches(':focus-visible')) event.preventDefault()
      }}
      {...props}
    />
  )
}

/** Tooltip do shadcn/ui no visual do app: papel e borda de 1px; mono e reto (square) ou cantos suaves (rounded). */
export function TooltipContent({
  className,
  look,
  sideOffset = 8,
  children,
  onEscapeKeyDown,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Content> & { look?: Look }) {
  const resolved = useLook(look)
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        onEscapeKeyDown={(event) => {
          onEscapeKeyDown?.(event)
          // O Radix trata o tooltip como camada: o Esc fecharia só ele. Com gaveta ou modal aberto,
          // repassa o Esc para a camada de baixo, que fecha no mesmo toque (como no <dialog> nativo).
          if (document.querySelector('[role="dialog"][data-state="open"]')) {
            setTimeout(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
          }
        }}
        className={cn(contentLooks[resolved], className)}
        {...props}
      >
        {children}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}
