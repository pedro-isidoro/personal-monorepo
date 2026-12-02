import type { ComponentProps } from 'react'
import { cn } from '../lib/utils'

/** Input do shadcn/ui: pílula com borda forte; o foco troca a borda pelo acento. */
export function Input({ className, type, ...props }: ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'h-11 w-full rounded-full border border-line-strong bg-surface text-base text-ink placeholder:text-ink-muted/80 focus-visible:border-accent',
        className,
      )}
      {...props}
    />
  )
}
