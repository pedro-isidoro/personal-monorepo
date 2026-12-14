import moviesData from '../data/movies.json'
import type { ScreenItem, ScreenKind } from '../data/types'
import { ptBR } from '../i18n/pt-BR'

/** Lista local de filmes, animações e séries (sem chamada de API). */
export const screenItems = moviesData as ScreenItem[]

/** Rótulos do pt-BR; os de cada idioma ficam nos dicionários (cinema.kinds e cinema.kindsPlural). */
export const kindLabel = ptBR.cinema.kinds
export const kindPlural = ptBR.cinema.kindsPlural

export function tmdbUrl(item: ScreenItem) {
  return `https://www.themoviedb.org/${item.kind === 'serie' ? 'tv' : 'movie'}/${item.tmdbId}`
}

export function countByKind(items: ScreenItem[]) {
  const counts: Record<ScreenKind, number> = { filme: 0, animacao: 0, serie: 0 }
  for (const i of items) counts[i.kind]++
  return counts
}
