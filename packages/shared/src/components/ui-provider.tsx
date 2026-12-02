import { Tooltip as TooltipPrimitive } from 'radix-ui'
import { createContext, useContext, type ReactNode } from 'react'

/**
 * Visual dos componentes compartilhados:
 * - square: cantos retos, borda de 1px e tooltip em mono (portfólio);
 * - rounded: pílulas e cantos suaves (hobbies e receitas).
 * As cores vêm sempre dos tokens do app (surface, ink, line, accent...).
 */
export type Look = 'square' | 'rounded'

const LookContext = createContext<Look>('rounded')

/** Look do app; um `look` passado direto no componente tem prioridade. */
export function useLook(override?: Look): Look {
  const look = useContext(LookContext)
  return override ?? look
}

/** Fica no topo do app: define o look e o provider dos tooltips (sem atraso). */
export function UIProvider({ look, children }: { look: Look; children: ReactNode }) {
  return (
    <LookContext.Provider value={look}>
      <TooltipPrimitive.Provider data-slot="tooltip-provider" delayDuration={0}>
        {children}
      </TooltipPrimitive.Provider>
    </LookContext.Provider>
  )
}
