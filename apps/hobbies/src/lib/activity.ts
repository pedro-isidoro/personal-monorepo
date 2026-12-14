import activityData from '../data/activity.json'
import syncStateData from '../data/sync-state.json'
import type { ActivityItem, ActivityKind, PanelId, SyncSource, SyncState } from '../data/types'
import { defaultLocale, type Locale } from '@personal/shared/lib/i18n'
import { ptBR } from '../i18n/pt-BR'

/** Novidades geradas pela sincronização (scripts/sync): títulos e datas que o site já publica. */
export const activity = activityData as ActivityItem[]
export const syncState = syncStateData as SyncState

/** Rótulos do pt-BR; os de cada idioma ficam nos dicionários (news.kinds). */
export const activityLabel = ptBR.news.kinds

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

/**
 * Idioma usado pelo Intl nas datas com mês abreviado. Em pt-PT o Intl escreve "4/12"; como os meses abreviados
 * são os mesmos, as duas variantes do português usam o formato "4 de dez".
 */
export const dateLocale = (locale: Locale): string => (locale === 'pt-PT' ? 'pt-BR' : locale)

/** "4 de dez" (ou "Dec 4") para AAAA-MM-DD. */
export function formatActivityDate(iso: string, locale: Locale = defaultLocale) {
  const format = new Intl.DateTimeFormat(dateLocale(locale), { day: 'numeric', month: 'short', timeZone: 'UTC' })
  return format.format(new Date(`${iso.slice(0, 10)}T00:00:00Z`)).replace(/\./g, '')
}

/** Data (dd/mm/aaaa no português) da última mudança de uma fonte no site. */
export function syncedAt(source: SyncSource, state: SyncState = syncState, locale: Locale = defaultLocale): string {
  const format = new Intl.DateTimeFormat(locale, { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' })
  return format.format(new Date(state.sources[source].updatedAt))
}
