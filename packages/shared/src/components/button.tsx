import { Slot } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '../lib/utils'
import { useLook, type Look } from './ui-provider'

export type ButtonVariant = 'default' | 'outline' | 'ghost'
export type ButtonSize = 'default' | 'icon'

interface LookClasses {
  base: string
  variant: Record<ButtonVariant, string>
  size: Record<ButtonSize, string>
  /** Botão de ícone com contorno: borda mais leve. */
  outlineIcon: string
}

/** Classes de cada look, na ordem base → variante → tamanho → combinação (no merge, a última vence). */
const looks: Record<Look, LookClasses> = {
  square: {
    base: 'inline-flex items-center justify-center border transition-colors duration-150 ease-out disabled:opacity-60',
    variant: {
      // Claro: #0369A1 + branco (≈5.9:1). Escuro: #38BDF8 + tinta blueprint.
      default:
        'border-accent-ink bg-accent-ink text-white hover:border-[#075985] hover:bg-[#075985] dark:text-[#0b1120] dark:hover:border-[#7dd3fc] dark:hover:bg-[#7dd3fc]',
      outline: 'border-line-strong bg-surface text-ink hover:border-accent hover:text-accent-ink',
      ghost: 'border-transparent text-ink-muted hover:text-accent-ink',
    },
    size: {
      default: 'min-h-11 gap-2 px-4 text-sm font-medium focus-visible:outline-offset-2',
      icon: 'size-11 shrink-0',
    },
    outlineIcon: 'border-line text-ink-muted',
  },
  rounded: {
    base: 'inline-flex items-center justify-center rounded-full transition-colors duration-150',
    variant: {
      default: 'bg-accent px-5 text-on-accent hover:opacity-90',
      outline: 'border border-line-strong bg-surface px-5 text-ink hover:border-ink-muted',
      ghost: 'px-3 text-ink-muted hover:bg-surface-2 hover:text-ink',
    },
    size: {
      default: 'min-h-11 gap-2 text-sm font-medium disabled:pointer-events-none disabled:opacity-50',
      icon: 'size-11 shrink-0 disabled:pointer-events-none disabled:opacity-40',
    },
    outlineIcon: 'border-line px-0 hover:border-line-strong hover:bg-surface-2',
  },
}

export interface ButtonStyleProps {
  look?: Look
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

/** Classes do botão para um look; útil em elementos que não são <Button>. */
export function buttonVariants({ look = 'rounded', variant = 'default', size = 'default', className }: ButtonStyleProps = {}) {
  const l = looks[look]
  return cn(l.base, l.variant[variant], l.size[size], variant === 'outline' && size === 'icon' && l.outlineIcon, className)
}

export type ButtonProps = ComponentProps<'button'> & Omit<ButtonStyleProps, 'className'> & { asChild?: boolean }

/** Button do shadcn/ui; o visual vem do look do app (UIProvider) ou da prop `look`. */
export function Button({ className, look, variant = 'default', size = 'default', asChild = false, ...props }: ButtonProps) {
  const resolved = useLook(look)
  const Comp = asChild ? Slot.Root : 'button'
  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={buttonVariants({ look: resolved, variant, size, className })}
      {...props}
    />
  )
}
