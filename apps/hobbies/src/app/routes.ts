import type { PanelId } from '../data/types'

/** As gavetas, na ordem do grid. Cada uma tem a própria rota. */
export const panelIds: readonly PanelId[] = ['academia', 'cinema', 'leitura', 'musica', 'moda', 'receitas']

/** Gavetas com um filtro principal no caminho: /leitura/lidos, /cinema/series, /moda/trabalho. */
export const filteredPanelIds = ['cinema', 'leitura', 'moda'] as const satisfies readonly PanelId[]

export const routes = {
  home: '/',
  panel: (id: PanelId, filter?: string) => (filter ? `/${id}/${filter}` : `/${id}`),
} as const

export function isPanelId(value: string | undefined): value is PanelId {
  return value !== undefined && (panelIds as readonly string[]).includes(value)
}
