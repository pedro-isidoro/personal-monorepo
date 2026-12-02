import { cva, type VariantProps } from 'class-variance-authority'
import { Toggle as TogglePrimitive } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '@personal/shared/lib/utils'

/** Chip de filtro (Toggle do shadcn/ui): ligado, inverte para tinta sobre papel. */
const toggleVariants = cva(
  'inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-150 border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink data-[state=on]:border-ink data-[state=on]:bg-ink data-[state=on]:text-bg',
  { variants: { variant: { chip: '' } }, defaultVariants: { variant: 'chip' } },
)

function Toggle({ className, variant, ...props }: ComponentProps<typeof TogglePrimitive.Root> & VariantProps<typeof toggleVariants>) {
  return <TogglePrimitive.Root data-slot="toggle" className={cn(toggleVariants({ variant, className }))} {...props} />
}

export { Toggle, toggleVariants }
