import { describe, expect, it } from 'vitest'
import type { Book, BookReading } from '../data/types'
import {
  books,
  finishedLabel,
  formatLabel,
  genreLabel,
  lastFinished,
  ratingLabel,
  seriesLabel,
  shelfState,
  statusLabel,
} from './books'

const reading = (status: BookReading['status'], finishedYear: number | null = null, finishedMonth: number | null = null): BookReading => ({
  format: 'Physical',
  status,
  finishedYear,
  finishedMonth,
})

const book = (formats: BookReading[], extra: Partial<Book> = {}): Book => ({ id: 'x', title: 'X', genres: [], formats, ...extra })

describe('shelfState', () => {
  it('prioriza lendo, depois lido, pausado, fila e por fim abandonado', () => {
    expect(shelfState(book([reading('Read'), reading('Reading')]))).toBe('lendo')
    expect(shelfState(book([reading('Paused'), reading('Read')]))).toBe('lido')
    expect(shelfState(book([reading('Dropped'), reading('Paused')]))).toBe('pausado')
    expect(shelfState(book([reading('WantToRead')]))).toBe('fila')
    expect(shelfState(book([reading('ToRead')]))).toBe('fila')
    expect(shelfState(book([reading('Dropped')]))).toBe('abandonado')
  })
})

describe('lastFinished', () => {
  it('pega a conclusão mais recente entre os formatos lidos, como AAAAMM', () => {
    const b = book([reading('Read', 2024, 3), reading('Read', 2025, null), reading('Reading', 2026, 1)])
    expect(lastFinished(b)).toBe(202500)
  })

  it('sem leitura concluída com ano, devolve 0', () => {
    expect(lastFinished(book([reading('Read'), reading('Reading')]))).toBe(0)
  })
})

describe('rótulos', () => {
  it('finishedLabel mostra mês/ano, só o ano ou nada', () => {
    expect(finishedLabel(3, 2025)).toBe('mar/2025')
    expect(finishedLabel(null, 2025)).toBe('2025')
    expect(finishedLabel(5, null)).toBeNull()
  })

  it('ratingLabel usa vírgula e só mostra casa decimal quando existe', () => {
    expect(ratingLabel(4.5)).toBe('4,5')
    expect(ratingLabel(4)).toBe('4')
  })

  it('seriesLabel junta série e volume', () => {
    expect(seriesLabel(book([], { series: 'Duna', volume: 2 }))).toBe('Duna, vol. 2')
    expect(seriesLabel(book([], { series: 'Duna' }))).toBe('Duna')
    expect(seriesLabel(book([]))).toBeNull()
  })

  it('statusLabel troca "lido" por "ouvido" no audiolivro', () => {
    expect(statusLabel('Read', 'Physical')).toBe('Lido')
    expect(statusLabel('Read', 'AudioBook')).toBe('Ouvido')
    expect(statusLabel('Reading', 'AudioBook')).toBe('Ouvindo')
  })
})

describe('dados exportados do BYOL', () => {
  it('têm ids únicos e ao menos um formato por livro', () => {
    expect(books.length).toBeGreaterThan(0)
    expect(new Set(books.map((b) => b.id)).size).toBe(books.length)
    for (const b of books) expect(b.formats.length, b.id).toBeGreaterThan(0)
  })

  it('só usam gêneros e formatos com rótulo em pt-BR', () => {
    for (const b of books) {
      for (const g of b.genres) expect(genreLabel[g], `${b.id}: ${g}`).toBeDefined()
      for (const f of b.formats) expect(formatLabel[f.format], `${b.id}: ${f.format}`).toBeDefined()
    }
  })
})
