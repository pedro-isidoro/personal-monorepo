// @vitest-environment node
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import type { Book } from '../../src/data/types.ts'
import { buildBooks, parseByolFeed } from './byol.ts'

const feed = parseByolFeed(readFileSync(join(import.meta.dirname, '__fixtures__', 'byol-feed.v1.json'), 'utf8'))
const options = { hideTerms: [], since: '2026-12-02T00:00:00Z', today: '2026-12-04', onDisk: () => true, versions: {} }

describe('buildBooks', () => {
  const { books, activity } = buildBooks(feed, [], options)

  it('publica só os campos permitidos, sem notas nem diário de leitura', () => {
    const json = JSON.stringify(books)
    expect(json).not.toContain('nota privada')
    expect(json).not.toContain('notes')
    expect(json).not.toContain('createdAt')
    expect(books[0]).toEqual({
      id: 'livro-antigo',
      sourceId: '00000000-0000-0000-0000-00000000d001',
      title: 'Livro Antigo',
      author: 'Autora Teste',
      series: undefined,
      volume: undefined,
      publisher: 'Editora',
      pages: 200,
      genres: ['Fantasy'],
      rating: 4.5,
      cover: '/images/books/livro-antigo.webp',
      formats: [{ format: 'Physical', status: 'Read', finishedMonth: 3, finishedYear: 2019 }],
    })
  })

  it('formatos sem tipo ficam de fora', () => {
    expect(books.find((book) => book.title === 'Livro Em Leitura')?.formats).toEqual([
      { format: 'Kindle', status: 'Reading', finishedMonth: null, finishedYear: null },
    ])
  })

  it('novidades: só livro criado depois da última atualização; o que já existia no BYOL não vira novidade de repente', () => {
    // "Livro Terminado Agora" foi criado em junho, antes da última atualização: a primeira sincronização não anuncia.
    expect(activity.map((item) => item.id)).toEqual(['book-started:livro-em-leitura:2026-12'])
    expect(activity.every((item) => item.date === '2026-12-04')).toBe(true)
  })

  it('a mudança de situação vira novidade uma vez só', () => {
    const before: Book[] = books.map((book) =>
      book.title === 'Livro Terminado Agora' ? { ...book, formats: [{ format: 'EBook', status: 'Reading', finishedMonth: null, finishedYear: null }] } : book,
    )
    const next = buildBooks(feed, before, options)
    expect(next.activity.map((item) => item.id)).toEqual(['book-finished:livro-terminado-agora:2026'])
    expect(buildBooks(feed, next.books, options).activity).toEqual([])
  })

  it('adota a exportação manual pelo título e autor, sem trocar o id nem a capa', () => {
    const manual: Book[] = [{ id: 'livro-antigo-manual', title: 'Livro Antigo', author: 'Autora Teste', genres: [], cover: '/images/books/livro-antigo-manual.webp', formats: [] }]
    const adopted = buildBooks(feed, manual, options)
    expect(adopted.books.find((book) => book.title === 'Livro Antigo')).toMatchObject({ id: 'livro-antigo-manual', cover: '/images/books/livro-antigo-manual.webp' })
    expect(adopted.removed).toEqual([])
  })
})
