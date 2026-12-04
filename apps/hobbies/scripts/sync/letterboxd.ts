import { XMLParser, XMLValidator } from 'fast-xml-parser'
import type { DiaryEntry } from '../../src/data/types.ts'
import { cleanText } from './privacy.ts'

/** Uma entrada do diário lida do RSS público, antes de virar DiaryEntry. */
export interface RssDiaryItem {
  guid: string
  slug: string
  title: string
  year: number
  watched: string
  rating?: number
  rewatch: boolean
  liked: boolean
  tmdbId?: number
  posterUrl?: string
  review?: string[]
  spoilers?: boolean
  link: string
}

export class FeedFormatError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'FeedFormatError'
  }
}

const parser = new XMLParser({
  ignoreAttributes: false,
  parseTagValue: false,
  trimValues: true,
  isArray: (name) => name === 'item',
})

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }

function decodeHtml(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity: string) => {
    if (entity[0] === '#') {
      const code = entity[1].toLowerCase() === 'x' ? Number.parseInt(entity.slice(2), 16) : Number.parseInt(entity.slice(1), 10)
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : ''
    }
    return ENTITIES[entity.toLowerCase()] ?? match
  })
}

function text(node: unknown): string | undefined {
  if (typeof node === 'string') return node
  if (node && typeof node === 'object' && '#text' in node) return String((node as { '#text': unknown })['#text'])
  return undefined
}

/** Parágrafos da resenha: tira o pôster, o "Watched on…" e o aviso de spoilers; mantém quebras de linha. */
function reviewParagraphs(html: string): string[] {
  return [...html.matchAll(/<p>([\s\S]*?)<\/p>/gi)]
    .map((match) => match[1])
    .filter((p) => !/<img\b/i.test(p) && !/^\s*Watched on\b/i.test(p) && !/This review may contain spoilers/i.test(p))
    .map((p) => decodeHtml(p.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '')))
    .map((p) => cleanText(p.replace(/\n[ \t]+/g, '\n'), 5000))
    .filter((p): p is string => p !== undefined)
}

const FILM_LINK = /^https:\/\/letterboxd\.com\/[^/]+\/film\/([a-z0-9-]+)\/(?:\d+\/)?$/

/** Lê o RSS; listas e itens que não são do diário ficam de fora. XML inválido lança FeedFormatError. */
export function parseLetterboxdRss(xml: string): RssDiaryItem[] {
  if (XMLValidator.validate(xml) !== true) throw new FeedFormatError('Letterboxd: RSS inválido')
  const document = parser.parse(xml) as { rss?: { channel?: { item?: Record<string, unknown>[] } } }
  const channel = document.rss?.channel
  if (!channel || typeof channel !== 'object') throw new FeedFormatError('Letterboxd: RSS sem canal')

  const items: RssDiaryItem[] = []
  for (const item of channel.item ?? []) {
    const guid = text(item.guid)
    if (!guid || !/^letterboxd-(watch|review)-\d+$/.test(guid)) continue
    const link = text(item.link) ?? ''
    const slug = FILM_LINK.exec(link)?.[1]
    const title = cleanText(decodeHtml(text(item['letterboxd:filmTitle']) ?? ''), 300)
    const year = Number(text(item['letterboxd:filmYear']))
    const watched = text(item['letterboxd:watchedDate']) ?? ''
    if (!slug || !title || !Number.isInteger(year) || !/^\d{4}-\d{2}-\d{2}$/.test(watched)) continue

    const description = text(item.description) ?? ''
    const rating = Number(text(item['letterboxd:memberRating']))
    const tmdbId = Number(text(item['tmdb:movieId']))
    const review = reviewParagraphs(description)
    const spoilers = /\(contains spoilers\)\s*$/i.test(text(item.title) ?? '') || /This review may contain spoilers/i.test(description)
    items.push({
      guid,
      slug,
      title,
      year,
      watched,
      rating: rating >= 0.5 && rating <= 5 ? rating : undefined,
      rewatch: text(item['letterboxd:rewatch']) === 'Yes',
      liked: text(item['letterboxd:memberLike']) === 'Yes',
      tmdbId: Number.isInteger(tmdbId) && tmdbId > 0 ? tmdbId : undefined,
      posterUrl: /<img\s[^>]*src="([^"]+)"/i.exec(description)?.[1],
      review: review.length > 0 ? review : undefined,
      spoilers: review.length > 0 && spoilers ? true : undefined,
      link,
    })
  }
  return items
}

/** Ordem do diário: mais recente primeiro; no mesmo dia, o registro mais novo (número maior do GUID). */
export function compareDiary(a: DiaryEntry, b: DiaryEntry): number {
  if (a.watched !== b.watched) return a.watched < b.watched ? 1 : -1
  const number = (guid: string) => Number(/-(\d+)$/.exec(guid)?.[1] ?? 0)
  return number(b.guid) - number(a.guid) || (a.guid < b.guid ? -1 : a.guid > b.guid ? 1 : 0)
}

export const legacyGuid = (entry: Pick<DiaryEntry, 'slug' | 'watched'>) => `legacy:${entry.slug}:${entry.watched}`

/** DiaryEntry na ordem de campos de sempre (bytes estáveis). */
export function toDiaryEntry(item: RssDiaryItem, poster: string | undefined): DiaryEntry {
  return {
    guid: item.guid,
    slug: item.slug,
    title: item.title,
    year: item.year,
    watched: item.watched,
    rating: item.rating,
    rewatch: item.rewatch,
    liked: item.liked,
    tmdbId: item.tmdbId,
    poster,
    review: item.review,
    spoilers: item.spoilers,
    link: item.link,
  }
}

export interface DiaryMerge {
  entries: DiaryEntry[]
  added: DiaryEntry[]
  updated: number
}

/**
 * Junta o RSS ao histórico: nada sai (o RSS só traz as ~50 últimas). Uma entrada do RSS atualiza a de
 * mesmo GUID; uma entrada antiga sem GUID do RSS ("legacy:…") é adotada pelo link, ou pelo slug + data.
 */
export function mergeDiary(existing: DiaryEntry[], incoming: RssDiaryItem[], posterFor: (item: RssDiaryItem) => string | undefined): DiaryMerge {
  const byGuid = new Map(existing.map((entry) => [entry.guid, entry]))
  const legacy = existing.filter((entry) => entry.guid.startsWith('legacy:'))
  const adopted = new Set<DiaryEntry>()
  const result = new Map(existing.map((entry) => [entry.guid, entry]))
  const added: DiaryEntry[] = []
  let updated = 0

  for (const item of incoming) {
    const previous =
      byGuid.get(item.guid) ??
      legacy.find((entry) => !adopted.has(entry) && entry.link === item.link && entry.watched === item.watched) ??
      legacy.find((entry) => !adopted.has(entry) && entry.slug === item.slug && entry.watched === item.watched)
    const next = toDiaryEntry(item, posterFor(item) ?? previous?.poster)
    if (previous) {
      adopted.add(previous)
      result.delete(previous.guid)
      if (JSON.stringify(previous) !== JSON.stringify(next)) updated++
    } else {
      added.push(next)
    }
    result.set(next.guid, next)
  }

  return { entries: [...result.values()].sort(compareDiary), added: added.sort(compareDiary), updated }
}
