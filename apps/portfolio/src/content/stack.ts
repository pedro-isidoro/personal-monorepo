import { ptBR, type Dictionary } from '../i18n/pt-BR'

export type StackId =
  | 'js'
  | 'ts'
  | 'react'
  | 'react-router'
  | 'html'
  | 'css'
  | 'chakra'
  | 'shadcn'
  | 'rhf'
  | 'responsive'
  | 'axios'
  | 'rest'
  | 'vite'
  | 'git'
  | 'vitest'
  | 'claude'
  | 'claude-code'
  | 'gemini'
  | 'gpt'
  | 'codex'
  | 'node'
  | 'salesforce'

export type StackGroupId = 'core' | 'ui' | 'flow' | 'ai' | 'study'

export interface StackItem {
  id: StackId
  label: string
}

export interface StackGroup {
  id: StackGroupId
  title: string
  /** Grupo de estudo: exibido com borda tracejada e selo "estudo". */
  study?: boolean
  note?: string
  items: StackItem[]
}

/** Grupos e itens, na ordem da página. Títulos, notas e rótulos ficam nos dicionários (stack.*). */
const groups: { id: StackGroupId; study?: boolean; items: StackId[] }[] = [
  { id: 'core', items: ['js', 'ts', 'react', 'react-router', 'html', 'css'] },
  { id: 'ui', items: ['chakra', 'shadcn', 'rhf', 'responsive'] },
  { id: 'flow', items: ['axios', 'rest', 'vite', 'git', 'vitest'] },
  { id: 'ai', items: ['claude', 'claude-code', 'gemini', 'gpt', 'codex'] },
  { id: 'study', study: true, items: ['node', 'salesforce'] },
]

export function getStackGroups(t: Dictionary): StackGroup[] {
  return groups.map(({ id, study, items }) => ({
    id,
    title: t.stack.groups[id].title,
    study,
    note: t.stack.groups[id].note || undefined,
    items: items.map((item) => ({ id: item, label: t.stack.labels[item] })),
  }))
}

/** Stack em pt-BR (o idioma padrão). */
export const stackGroups = getStackGroups(ptBR)

export function stackLabel(id: StackId, t: Dictionary = ptBR): string {
  return t.stack.labels[id] ?? id
}
