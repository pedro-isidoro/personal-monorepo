import { useRef } from 'react'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Foco de um Dialog/Sheet aberto por estado ou pela rota (sem DialogTrigger), como no <dialog> nativo:
 * ao abrir, vai para o elemento marcado com data-autofocus (ex.: o título) ou para o primeiro
 * elemento focável (links incluídos; o Radix pula links);
 * ao fechar, volta para quem estava focado antes de abrir (o Radix só devolve ao Trigger).
 */
export function useDialogFocus() {
  const opener = useRef<HTMLElement | null>(null)

  return {
    onOpenAutoFocus(event: Event) {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      event.preventDefault()
      const container = event.target as HTMLElement
      const first = container.querySelector<HTMLElement>('[data-autofocus]') ?? container.querySelector<HTMLElement>(FOCUSABLE)
      ;(first ?? container).focus()
    },
    onCloseAutoFocus(event: Event) {
      event.preventDefault()
      const target = opener.current
      opener.current = null
      if (target?.isConnected) target.focus({ preventScroll: true })
    },
  }
}
