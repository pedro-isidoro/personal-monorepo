import { createContext, useContext } from 'react'
import { experience } from '../../content/experience'
import type { StackId } from '../../content/stack'

/** Id do painel da empresa: acende a stack inteira da PrimeSet. */
export const COMPANY_ID = 'primeset'

/** O que está em foco: um card (ou o painel da empresa) ou um item da stack. */
export type Highlight = { source: 'card'; id: string } | { source: 'stack'; id: StackId } | null

interface HighlightValue {
  highlight: Highlight
  setHighlight: (next: Highlight) => void
}

export const HighlightContext = createContext<HighlightValue>({ highlight: null, setHighlight: () => {} })

export function useHighlight() {
  return useContext(HighlightContext)
}

function stackOf(cardId: string): readonly StackId[] {
  if (cardId === COMPANY_ID) return experience.stack
  return experience.deliveries.find((d) => d.id === cardId)?.stack ?? []
}

export function isCardLit(h: Highlight, cardId: string): boolean {
  if (!h) return false
  return h.source === 'card' ? h.id === cardId : stackOf(cardId).includes(h.id)
}

export function isStackLit(h: Highlight, stackId: StackId): boolean {
  if (!h) return false
  if (h.source === 'stack') return h.id === stackId
  return stackOf(h.id).includes(stackId)
}

/** O item aparece na experiência profissional (empresa ou alguma entrega)? */
export function isUsedAtWork(stackId: StackId): boolean {
  return experience.stack.includes(stackId) || experience.deliveries.some((d) => d.stack.includes(stackId))
}
