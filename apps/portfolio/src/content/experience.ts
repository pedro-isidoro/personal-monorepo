import { ptBR, type Dictionary } from '../i18n/pt-BR'
import type { StackId } from './stack'

export type DeliveryId = 'monorepo' | 'api' | 'marketplace' | 'support' | 'workflow'

export interface Delivery {
  id: DeliveryId
  title: string
  /** Rótulo técnico curto, exibido em mono. */
  path: string
  points: string[]
  /**
   * Itens da seção Stack citados nesta entrega (destaque cruzado).
   * Só entra aqui o que o texto da entrega menciona explicitamente.
   */
  stack: StackId[]
  /** Temas e ferramentas que não são itens da seção Stack. */
  topics?: string[]
}

export interface ExperienceData {
  company: string
  role: string
  start: { label: string; iso: string }
  context: string
  /**
   * Tecnologias usadas na PrimeSet como um todo (linha "Tecnologias" do perfil).
   * Chakra UI e shadcn/ui ficam aqui, sem atribuição a uma entrega específica.
   */
  stack: StackId[]
  deliveries: Delivery[]
}

/** Estrutura da experiência (empresa, data, itens da Stack). Os textos ficam nos dicionários (experience.*). */
const structure = {
  company: 'PrimeSet',
  start: '2024-11',
  stack: ['js', 'ts', 'react', 'react-router', 'vite', 'chakra', 'shadcn', 'axios', 'rest', 'rhf', 'vitest', 'git'],
  deliveries: [
    { id: 'monorepo', stack: ['vite', 'react', 'ts', 'react-router'] },
    { id: 'api', stack: ['js', 'ts', 'react', 'axios', 'rest', 'rhf'] },
    { id: 'marketplace', stack: [] },
    { id: 'support', stack: [] },
    { id: 'workflow', stack: ['git', 'vitest', 'claude', 'claude-code', 'gemini', 'gpt'] },
  ],
} satisfies { company: string; start: string; stack: StackId[]; deliveries: { id: DeliveryId; stack: StackId[] }[] }

export function getExperience(t: Dictionary): ExperienceData {
  return {
    company: structure.company,
    role: t.experience.role,
    start: { label: t.date.month(structure.start), iso: structure.start },
    context: t.experience.context,
    stack: structure.stack,
    deliveries: structure.deliveries.map(({ id, stack }) => {
      const { title, path, points, topics } = t.experience.deliveries[id]
      return { id, title, path, points, stack, topics: topics.length > 0 ? topics : undefined }
    }),
  }
}

/** Experiência em pt-BR (o idioma padrão). Os ids e a stack são os mesmos em todos os idiomas. */
export const experience = getExperience(ptBR)
