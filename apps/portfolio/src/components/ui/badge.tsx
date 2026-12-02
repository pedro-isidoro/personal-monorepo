import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/** Etiqueta de tecnologia (badge do shadcn/ui): mono, cantos retos, destaque quando ligada a uma entrega. */
const badgeVariants = cva(
  'inline-flex items-center gap-2 border px-2 py-1 font-mono text-xs leading-none transition-colors duration-150',
  {
    variants: {
      variant: {
        solid: 'border-line',
        dashed: 'border-dashed border-line-strong',
      },
      active: {
        true: 'bg-accent-soft text-accent-ink',
        false: 'text-ink-muted',
      },
    },
    defaultVariants: { variant: 'solid', active: false },
  },
)

function Badge({
  className,
  variant = 'solid',
  active = false,
  asChild = false,
  ...props
}: ComponentProps<'span'> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'span'
  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      data-active={active || undefined}
      className={cn(badgeVariants({ variant, active }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
