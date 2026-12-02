import type { CSSProperties } from 'react'
import { Toaster as Sonner, type ToasterProps } from 'sonner'

/** Região de avisos (Sonner, o toast do shadcn/ui). O visual de cada aviso vem de `notify` (lib/notify). */
function Toaster(props: ToasterProps) {
  return (
    <Sonner
      position="bottom-center"
      offset={24}
      mobileOffset={16}
      containerAriaLabel="Avisos"
      toastOptions={{ unstyled: true, className: 'flex w-full justify-center' }}
      style={{ '--width': 'min(28rem, calc(100vw - 2rem))' } as CSSProperties}
      {...props}
    />
  )
}

export { Toaster }
