import { ToggleGroup as ToggleGroupPrimitive } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '@personal/shared/lib/utils'
import { toggleVariants } from './toggle'

/** Toggle Group do shadcn/ui: um grupo de chips; setas do teclado andam entre eles. */
function ToggleGroup({ className, ...props }: ComponentProps<typeof ToggleGroupPrimitive.Root>) {
  return <ToggleGroupPrimitive.Root data-slot="toggle-group" className={cn('flex gap-2', className)} {...props} />
}

function ToggleGroupItem({ className, ...props }: ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  return <ToggleGroupPrimitive.Item data-slot="toggle-group-item" className={cn(toggleVariants(), className)} {...props} />
}

export { ToggleGroup, ToggleGroupItem }
