import { describe, expect, it } from 'vitest'
import type { ScreenItem } from '../data/types'
import { countByKind, kindLabel, screenItems, tmdbUrl } from './screen'

const item = (kind: ScreenItem['kind'], tmdbId = 1): ScreenItem => ({ id: `${kind}-${tmdbId}`, kind, title: 'T', year: 2000, tmdbId, listOrder: 1 })

describe('tmdbUrl', () => {
  it('série abre em /tv; filme e animação em /movie', () => {
    expect(tmdbUrl(item('serie', 1396))).toBe('https://www.themoviedb.org/tv/1396')
    expect(tmdbUrl(item('filme', 1359))).toBe('https://www.themoviedb.org/movie/1359')
    expect(tmdbUrl(item('animacao', 129))).toBe('https://www.themoviedb.org/movie/129')
  })
})

describe('countByKind', () => {
  it('conta por tipo, com zero nos tipos ausentes', () => {
    expect(countByKind([item('filme'), item('filme', 2), item('serie')])).toEqual({ filme: 2, animacao: 0, serie: 1 })
  })
})

describe('lista local de filmes e séries', () => {
  it('tem ids únicos e só tipos conhecidos', () => {
    expect(screenItems.length).toBeGreaterThan(0)
    expect(new Set(screenItems.map((i) => i.id)).size).toBe(screenItems.length)
    for (const i of screenItems) expect(kindLabel[i.kind], i.id).toBeDefined()
  })
})
