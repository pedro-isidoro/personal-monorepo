import type { ReactNode } from 'react'
import { Button, type ButtonProps } from './button'
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip'

interface IconButtonProps extends Omit<ButtonProps, 'children' | 'size' | 'asChild'> {
  /** Rótulo verbo-primeiro: vira o nome acessível e o texto do tooltip. */
  label: string
  children: ReactNode
  /** below: abaixo, alinhado à direita; left: à esquerda. */
  tooltipSide?: 'below' | 'left'
  /**
   * Ancora o tooltip num <span> em volta do botão, para ele aparecer também
   * quando o botão está desabilitado (ex.: anterior/próxima nas pontas da lista).
   */
  tooltipWhenDisabled?: boolean
}

/** Botão de ícone 44×44 (Button do shadcn/ui, variante outline) com tooltip. */
export function IconButton({
  label,
  children,
  variant = 'outline',
  tooltipSide = 'below',
  tooltipWhenDisabled = false,
  ...rest
}: IconButtonProps) {
  const button = (
    <Button type="button" variant={variant} size="icon" aria-label={label} {...rest}>
      {children}
    </Button>
  )
  return (
    <Tooltip>
      <TooltipTrigger asChild>{tooltipWhenDisabled ? <span className="inline-flex">{button}</span> : button}</TooltipTrigger>
      <TooltipContent look={rest.look} {...(tooltipSide === 'below' ? { side: 'bottom', align: 'end' } : { side: 'left' })}>
        {label}
      </TooltipContent>
    </Tooltip>
  )
}
