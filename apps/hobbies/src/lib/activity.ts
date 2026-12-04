import activityData from '../data/activity.json'
import syncStateData from '../data/sync-state.json'
import type { ActivityItem, ActivityKind, PanelId, SyncSource, SyncState } from '../data/types'

/** Novidades geradas pela sincronização (scripts/sync): títulos e datas que o site já publica. */
export const activity = activityData as ActivityItem[]
export const syncState = syncStateData as SyncState

export const activityLabel: Record<ActivityKind, string> = {
  'film-watched': 'Filme assistido',
  'look-new': 'Look novo',
  'piece-new': 'Peça nova',
  'book-started': 'Livro iniciado',
  'book-finished': 'Livro concluído',
}

/** Gaveta que mostra o item de cada novidade. */
export const activityPanel: Record<ActivityKind, PanelId> = {
  'film-watched': 'cinema',
  'look-new': 'moda',
  'piece-new': 'moda',
  'book-started': 'leitura',
  'book-finished': 'leitura',
}

/** As mais recentes primeiro (o arquivo já vem nessa ordem; a ordenação aqui não depende disso). */
export function recentActivity(items: readonly ActivityItem[], limit = 6): ActivityItem[] {
  return [...items].sort((a, b) => (a.date !== b.date ? (a.date < b.date ? 1 : -1) : a.id < b.id ? -1 : 1)).slice(0, limit)
}

const dayFormat = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const fullFormat = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' })

/** "4 de dez" para AAAA-MM-DD. */
export const formatActivityDate = (iso: string) => dayFormat.format(new Date(`${iso.slice(0, 10)}T00:00:00Z`)).replace(/\./g, '')

/** Data (dd/mm/aaaa) da última mudança de uma fonte no site. */
export function syncedAt(source: SyncSource, state: SyncState = syncState): string {
  return fullFormat.format(new Date(state.sources[source].updatedAt))
}
