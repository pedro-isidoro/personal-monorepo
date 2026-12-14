import booksData from '../data/books.json'
import type { Book, BookFormat, BookStatus } from '../data/types'
import { defaultLocale, type Locale } from '@personal/shared/lib/i18n'
import { ptBR, type Dictionary } from '../i18n/pt-BR'

/** Livros exportados do BYOL (só o tipo "Livro"; mangás e webtoons ficam de fora). */
export const books = booksData as Book[]

/* Rótulos: os mesmos do BYOL. Os de cada idioma ficam nos dicionários (reading.*); aqui, os do pt-BR. */
export const genreLabel = ptBR.reading.genreNames
export const formatLabel = ptBR.reading.formats

export function statusLabel(status: BookStatus, format: BookFormat, labels: Dictionary['reading'] = ptBR.reading) {
  return (format === 'AudioBook' ? labels.statusListen : labels.statusRead)[status]
}

/** Situação geral do livro, usada nos filtros. */
export type ShelfState = 'lendo' | 'lido' | 'pausado' | 'fila' | 'abandonado'

export const shelfStateLabel = ptBR.reading.shelfStates

/** Rótulo no singular, para o selo do card. */
export const shelfStateBadge = ptBR.reading.shelfBadges

export function shelfState(book: Book): ShelfState {
  const statuses = book.formats.map((f) => f.status)
  if (statuses.includes('Reading')) return 'lendo'
  if (statuses.includes('Read')) return 'lido'
  if (statuses.includes('Paused')) return 'pausado'
  if (statuses.includes('ToRead') || statuses.includes('WantToRead')) return 'fila'
  return 'abandonado'
}

/** Mês/ano mais recente em que o livro foi concluído, como número ordenável (AAAAMM). */
export function lastFinished(book: Book): number {
  let best = 0
  for (const f of book.formats) {
    if (f.status !== 'Read' || f.finishedYear === null) continue
    best = Math.max(best, f.finishedYear * 100 + (f.finishedMonth ?? 0))
  }
  return best
}

export function finishedLabel(month: number | null, year: number | null, months: readonly string[] = ptBR.reading.months) {
  if (year === null) return null
  return month ? `${months[month - 1]}/${year}` : String(year)
}

export function ratingLabel(rating: number, locale: Locale = defaultLocale) {
  return rating.toLocaleString(locale, { minimumFractionDigits: rating % 1 ? 1 : 0 })
}

export function seriesLabel(book: Book, volume: Dictionary['reading']['volume'] = ptBR.reading.volume) {
  if (!book.series) return null
  return book.volume ? volume(book.series, book.volume) : book.series
}
