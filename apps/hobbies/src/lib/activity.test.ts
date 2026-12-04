import { describe, expect, it } from 'vitest'
import { diary, diaryHistory, DIARY_LIMIT } from '../data/letterboxd'
import type { ActivityItem, ActivityKind, SyncState } from '../data/types'
import { activity, activityLabel, activityPanel, formatActivityDate, recentActivity, syncedAt, syncState } from './activity'

const item = (id: string, date: string, kind: ActivityKind = 'film-watched'): ActivityItem => ({ id, kind, date, title: id, ref: id })

describe('novidades', () => {
  it('as mais recentes primeiro; no mesmo dia, pela ordem do id; com limite', () => {
    const items = [item('b', '2026-12-01'), item('c', '2026-12-03'), item('a', '2026-12-01'), item('d', '2026-11-01')]
    expect(recentActivity(items, 3).map((i) => i.id)).toEqual(['c', 'a', 'b'])
    expect(recentActivity([])).toEqual([])
  })

  it('todo tipo tem rótulo e gaveta', () => {
    const kinds: ActivityKind[] = ['film-watched', 'look-new', 'piece-new', 'book-started', 'book-finished']
    for (const kind of kinds) {
      expect(activityLabel[kind]).toBeTruthy()
      expect(['cinema', 'moda', 'leitura']).toContain(activityPanel[kind])
    }
  })

  it('datas em pt-BR, sem depender do fuso', () => {
    expect(formatActivityDate('2026-12-04')).toBe('4 de dez')
    const state: SyncState = { schemaVersion: 1, sources: { letterboxd: { updatedAt: '2026-12-04T23:30:00Z' }, byos: { updatedAt: '2026-12-02T00:00:00Z' }, byol: { updatedAt: '2026-01-31T12:00:00Z' } } }
    expect(syncedAt('letterboxd', state)).toBe('04/12/2026')
    expect(syncedAt('byol', state)).toBe('31/01/2026')
  })
})

describe('dados da sincronização', () => {
  it('sync-state.json tem as três fontes com data ISO', () => {
    expect(syncState.schemaVersion).toBe(1)
    for (const source of ['letterboxd', 'byos', 'byol'] as const) {
      expect(syncState.sources[source].updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/)
    }
  })

  it('activity.json só tem os campos permitidos e ids únicos', () => {
    expect(new Set(activity.map((i) => i.id)).size).toBe(activity.length)
    for (const entry of activity) expect(Object.keys(entry).sort()).toEqual(['date', 'id', 'kind', 'ref', 'title'])
  })

  it('o diário guarda o histórico por GUID único e o site mostra as 50 mais recentes', () => {
    expect(new Set(diaryHistory.map((d) => d.guid)).size).toBe(diaryHistory.length)
    expect(diaryHistory.every((d) => /^(letterboxd-(watch|review)-\d+|legacy:[a-z0-9-]+:\d{4}-\d{2}-\d{2})$/.test(d.guid))).toBe(true)
    expect(diary.length).toBe(Math.min(DIARY_LIMIT, diaryHistory.length))
    const dates = diaryHistory.map((d) => d.watched)
    expect(dates).toEqual([...dates].sort().reverse())
  })
})
