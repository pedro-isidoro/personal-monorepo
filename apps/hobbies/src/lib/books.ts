import booksData from '../data/books.json'
import type { Book, BookFormat, BookGenre, BookStatus } from '../data/types'

/** Livros exportados do BYOL (só o tipo "Livro"; mangás e webtoons ficam de fora). */
export const books = booksData as Book[]

/** Rótulos em pt-BR, os mesmos do BYOL. */
export const genreLabel: Record<BookGenre, string> = {
  Fantasy: 'Fantasia',
  ScienceFiction: 'Ficção científica',
  Romance: 'Romance',
  Mystery: 'Mistério',
  Thriller: 'Suspense',
  Horror: 'Terror',
  Drama: 'Drama',
  Comedy: 'Comédia',
  Action: 'Ação',
  Adventure: 'Aventura',
  SliceOfLife: 'Slice of life',
  Historical: 'Histórico',
  Biography: 'Biografia',
  SelfHelp: 'Autoajuda',
  Philosophy: 'Filosofia',
  Classic: 'Clássico',
  Nonfiction: 'Não ficção',
  Poetry: 'Poesia',
}

export const formatLabel: Record<BookFormat, string> = {
  Kindle: 'Kindle',
  Physical: 'Físico',
  AudioBook: 'Audiolivro',
  EBook: 'E-book',
  Web: 'Web',
}

const statusLabelRead: Record<BookStatus, string> = {
  Read: 'Lido',
  Reading: 'Lendo',
  WantToRead: 'Quero ler',
  ToRead: 'Para ler',
  Paused: 'Pausado',
  Dropped: 'Abandonado',
}

const statusLabelListen: Record<BookStatus, string> = {
  Read: 'Ouvido',
  Reading: 'Ouvindo',
  WantToRead: 'Quero ouvir',
  ToRead: 'Para ouvir',
  Paused: 'Pausado',
  Dropped: 'Abandonado',
}

export function statusLabel(status: BookStatus, format: BookFormat) {
  return (format === 'AudioBook' ? statusLabelListen : statusLabelRead)[status]
}

/** Situação geral do livro, usada nos filtros. */
export type ShelfState = 'lendo' | 'lido' | 'pausado' | 'fila' | 'abandonado'

export const shelfStateLabel: Record<ShelfState, string> = {
  lendo: 'Lendo',
  lido: 'Lidos',
  pausado: 'Pausados',
  fila: 'Na fila',
  abandonado: 'Abandonados',
}

/** Rótulo no singular, para o selo do card. */
export const shelfStateBadge: Record<ShelfState, string> = {
  lendo: 'Lendo',
  lido: 'Lido',
  pausado: 'Pausado',
  fila: 'Na fila',
  abandonado: 'Abandonado',
}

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

const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

export function finishedLabel(month: number | null, year: number | null) {
  if (year === null) return null
  return month ? `${months[month - 1]}/${year}` : String(year)
}

export function ratingLabel(rating: number) {
  return rating.toLocaleString('pt-BR', { minimumFractionDigits: rating % 1 ? 1 : 0 })
}

export function seriesLabel(book: Book) {
  if (!book.series) return null
  return book.volume ? `${book.series}, vol. ${book.volume}` : book.series
}
