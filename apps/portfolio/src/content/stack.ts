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

export interface StackItem {
  id: StackId
  label: string
}

export interface StackGroup {
  id: string
  title: string
  /** Grupo de estudo: exibido com borda tracejada e selo "estudo". */
  study?: boolean
  note?: string
  items: StackItem[]
}

export const stackGroups: StackGroup[] = [
  {
    id: 'core',
    title: 'Core Front-end',
    items: [
      { id: 'js', label: 'JavaScript (ES6+)' },
      { id: 'ts', label: 'TypeScript' },
      { id: 'react', label: 'React' },
      { id: 'react-router', label: 'React Router' },
      { id: 'html', label: 'HTML5' },
      { id: 'css', label: 'CSS3' },
    ],
  },
  {
    id: 'ui',
    title: 'UI & Formulários',
    items: [
      { id: 'chakra', label: 'Chakra UI' },
      { id: 'shadcn', label: 'shadcn/ui' },
      { id: 'rhf', label: 'React Hook Form' },
      { id: 'responsive', label: 'Design Responsivo' },
    ],
  },
  {
    id: 'flow',
    title: 'Dados, Qualidade & Fluxo',
    items: [
      { id: 'axios', label: 'Axios' },
      { id: 'rest', label: 'APIs REST' },
      { id: 'vite', label: 'Vite' },
      { id: 'git', label: 'Git & GitHub' },
      { id: 'vitest', label: 'Vitest (com apoio de IA)' },
    ],
  },
  {
    id: 'ai',
    title: 'IA no Fluxo de Trabalho',
    note: 'Uso supervisionado, com validação técnica do resultado.',
    items: [
      { id: 'claude', label: 'Claude' },
      { id: 'claude-code', label: 'Claude Code' },
      { id: 'gemini', label: 'Gemini' },
      { id: 'gpt', label: 'GPT' },
      { id: 'codex', label: 'Codex' },
    ],
  },
  {
    id: 'study',
    title: 'Em Estudo / Exploração',
    study: true,
    note: 'Estudo pessoal — sem experiência profissional.',
    items: [
      { id: 'node', label: 'Node.js' },
      { id: 'salesforce', label: 'Salesforce' },
    ],
  },
]

const labels = new Map(stackGroups.flatMap((g) => g.items.map((i) => [i.id, i.label] as const)))

export function stackLabel(id: StackId): string {
  return labels.get(id) ?? id
}
