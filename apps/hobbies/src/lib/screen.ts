import moviesData from '../data/movies.json'
import type { ScreenItem, ScreenKind } from '../data/types'

/** Lista local de filmes, animações e séries (sem chamada de API). */
export const screenItems = moviesData as ScreenItem[]

export const kindLabel: Record<ScreenKind, string> = {
  filme: 'Filme',
  animacao: 'Animação',
  serie: 'Série',
}

export const kindPlural: Record<ScreenKind, string> = {
  filme: 'Filmes',
  animacao: 'Animações',
  serie: 'Séries',
}

export function tmdbUrl(item: ScreenItem) {
  return `https://www.themoviedb.org/${item.kind === 'serie' ? 'tv' : 'movie'}/${item.tmdbId}`
}

export function countByKind(items: ScreenItem[]) {
  const counts: Record<ScreenKind, number> = { filme: 0, animacao: 0, serie: 0 }
  for (const i of items) counts[i.kind]++
  return counts
}
