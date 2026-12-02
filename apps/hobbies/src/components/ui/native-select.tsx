import type { ComponentProps } from 'react'
import { cn } from '@personal/shared/lib/utils'

/** Native Select do shadcn/ui. Mantém a seta e a lista nativas do sistema (melhores no celular). */
function NativeSelect({ className, ...props }: ComponentProps<'select'>) {
  return (
    <select
      data-slot="native-select"
      className={cn('h-11 rounded-full border border-line-strong bg-surface px-4 text-sm text-ink', className)}
      {...props}
    />
  )
}

function NativeSelectOption(props: ComponentProps<'option'>) {
  return <option data-slot="native-select-option" {...props} />
}

export { NativeSelect, NativeSelectOption }
