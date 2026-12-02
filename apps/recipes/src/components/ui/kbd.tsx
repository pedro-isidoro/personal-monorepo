import type { ComponentProps } from 'react'
import { cn } from '@personal/shared/lib/utils'

/** Kbd do shadcn/ui: tecla de atalho. */
function Kbd({ className, ...props }: ComponentProps<'kbd'>) {
  return (
    <kbd
      data-slot="kbd"
      className={cn('rounded-md border border-line-strong px-2 py-0.5 font-sans text-xs text-ink-muted', className)}
      {...props}
    />
  )
}

export { Kbd }
