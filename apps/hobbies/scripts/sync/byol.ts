import type { ActivityItem, Book, BookReading } from '../../src/data/types.ts'
import { feedImage, int, list, num, parseFeed, planImage, type ImageContext, type ImageJob, type Json } from './feed.ts'
import { assignIds, byCodepoint, guardShrink, naturalKey, slugify } from './merge.ts'
import { assertAllowedKeys, cleanText, enumList, isEnum, isPrivateName } from './privacy.ts'

/** Feed do BYOL (GET /api/v1/feed/hobbies, só livros) → books.json, na mesma forma da exportação manual. */

export const BYOL_LABEL = 'BYOL'

export interface BooksOptions extends ImageContext {
  hideTerms: readonly string[]
  /** Última atualização do BYOL no site: um livro novo criado antes disso não vira novidade. */
  since?: string
  /** Dia da sincronização (AAAA-MM-DD): a data das novidades de leitura. */
  today: string
}

export interface BooksBuild {
  books: Book[]
  images: ImageJob[]
  activity: ActivityItem[]
  removed: string[]
  skipped: number
}

export function parseByolFeed(body: string): Json {
  return parseFeed(body, 'byol', BYOL_LABEL)
}

function formats(value: unknown): BookReading[] {
  if (!Array.isArray(value)) return []
  return value.flatMap((format: Json) =>
    isEnum('bookFormat', format?.format)
      ? [
          {
            format: format.format,
            status: isEnum('bookStatus', format.status) ? format.status : 'ToRead',
            finishedMonth: int(format.finishedMonth) ?? null,
            finishedYear: int(format.finishedYear) ?? null,
          },
        ]
      : [],
  )
}

const isReading = (book: Pick<Book, 'formats'> | undefined) => !!book?.formats.some((f) => f.status === 'Reading')
const finishedYears = (book: Pick<Book, 'formats'> | undefined) =>
  new Set((book?.formats ?? []).filter((f) => f.status === 'Read' && f.finishedYear !== null).map((f) => f.finishedYear as number))

export function buildBooks(feed: Json, current: Book[], options: BooksOptions): BooksBuild {
  const images: ImageJob[] = []
  const activity: ActivityItem[] = []
  let skipped = 0
  const thisYear = Number(options.today.slice(0, 4))

  const feedBooks = list(feed, 'books', BYOL_LABEL).filter((book) => {
    const ok = !!cleanText(book.title, 300) && !isPrivateName(String(book.title), options.hideTerms)
    if (!ok) skipped++
    return ok
  })
  const ids = assignIds(
    current,
    feedBooks.map((book) => ({
      sourceId: String(book.id),
      key: naturalKey(String(book.title), cleanText(book.author) ?? ''),
      slug: slugify(String(book.title), 80),
    })),
    (book) => naturalKey(book.title, book.author ?? ''),
  )

  const books: Book[] = feedBooks.map((book) => {
    const { id, previous } = ids.bySource.get(String(book.id))!
    const image = feedImage(book.image)
    const sitePath = `/images/books/${id}.webp`
    const framing = image?.framing
    const focus = framing && framing.fit === 'Cover' && !(framing.x === 50 && framing.y === 50 && framing.zoom === 1) ? framing : undefined
    const hasCover = planImage(options, sitePath, image, images, focus && { x: focus.x, y: focus.y, zoom: focus.zoom })
    const rating = num(book.rating)
    const next: Book = {
      id,
      sourceId: String(book.id),
      title: cleanText(book.title, 300)!,
      author: cleanText(book.author),
      series: cleanText(book.series),
      volume: int(book.volume),
      publisher: cleanText(book.publisher),
      pages: int(book.pages),
      genres: enumList('genre', book.genres),
      rating: rating !== undefined && rating >= 0.5 && rating <= 5 ? rating : undefined,
      cover: hasCover ? sitePath : undefined,
      formats: formats(book.formats),
    }

    // Novidades de leitura: só mudanças desde a sincronização anterior.
    const isNew = !previous && (!options.since || String(book.createdAt ?? '') > options.since)
    if ((previous || isNew) && isReading(next) && !isReading(previous)) {
      activity.push({ id: `book-started:${id}:${options.today.slice(0, 7)}`, kind: 'book-started', date: options.today, title: next.title, ref: id })
    }
    const before = finishedYears(previous)
    for (const year of finishedYears(next)) {
      if ((previous || isNew) && !before.has(year) && year >= thisYear - 1) {
        activity.push({ id: `book-finished:${id}:${year}`, kind: 'book-finished', date: options.today, title: next.title, ref: id })
      }
    }
    return next
  })
  books.sort((a, b) => byCodepoint(a.title, b.title) || byCodepoint(a.id, b.id))

  guardShrink(BYOL_LABEL, current.length, ids.removed.length)
  for (const book of books) {
    assertAllowedKeys('book', book)
    for (const format of book.formats) assertAllowedKeys('bookFormat', format)
  }
  return { books, images, activity, removed: ids.removed.map((book) => book.title), skipped }
}
