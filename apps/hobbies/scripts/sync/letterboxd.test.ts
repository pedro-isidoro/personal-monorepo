// @vitest-environment node
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import type { DiaryEntry } from '../../src/data/types.ts'
import { FeedFormatError, legacyGuid, mergeDiary, parseLetterboxdRss } from './letterboxd.ts'

const fixture = (name: string) => readFileSync(join(import.meta.dirname, '__fixtures__', name), 'utf8')
const poster = (slug: string) => `/images/films/${slug}.webp`

describe('parseLetterboxdRss', () => {
  const items = parseLetterboxdRss(fixture('letterboxd-rss.xml'))

  it('lê só o diário: listas ficam de fora', () => {
    expect(items.map((item) => item.guid)).toEqual(['letterboxd-watch-3000', 'letterboxd-review-2000', 'letterboxd-watch-1500'])
  })

  it('lê os campos do diário', () => {
    expect(items[0]).toEqual({
      guid: 'letterboxd-watch-3000',
      slug: 'filme-novo',
      title: 'Filme Novo',
      year: 2025,
      watched: '2026-12-02',
      rating: 4,
      rewatch: false,
      liked: true,
      tmdbId: 111,
      posterUrl: 'https://a.ltrbxd.com/resized/film-poster/filme-novo-0-600-0-900-crop.jpg?v=1',
      review: undefined,
      spoilers: undefined,
      link: 'https://letterboxd.com/pessoa_teste/film/filme-novo/',
    })
  })

  it('separa a resenha em parágrafos, sem o aviso de spoilers, e decodifica o HTML', () => {
    expect(items[1].review).toEqual(['Primeiro parágrafo & um "detalhe".', 'Linha um\nlinha dois'])
    expect(items[1].spoilers).toBe(true)
  })

  it('tira o slug do link mesmo quando o filme foi registrado de novo (/1/)', () => {
    expect(items[2]).toMatchObject({ slug: 'filme-revisto', rewatch: true, tmdbId: undefined })
  })

  it('XML quebrado é um erro de formato, para a fonte manter os dados anteriores', () => {
    expect(() => parseLetterboxdRss(fixture('letterboxd-rss-malformed.xml'))).toThrow(FeedFormatError)
    expect(() => parseLetterboxdRss('<html><body>manutenção</body></html>')).toThrow(FeedFormatError)
  })
})

describe('mergeDiary', () => {
  const items = parseLetterboxdRss(fixture('letterboxd-rss.xml'))
  const old: DiaryEntry = {
    guid: legacyGuid({ slug: 'filme-antigo', watched: '2026-01-10' }),
    slug: 'filme-antigo',
    title: 'Filme Antigo',
    year: 1990,
    watched: '2026-01-10',
    rewatch: false,
    liked: false,
    link: 'https://letterboxd.com/pessoa_teste/film/filme-antigo/',
  }

  it('acumula o histórico: o que saiu do RSS continua, e o novo entra em ordem', () => {
    const merged = mergeDiary([old], items, (item) => poster(item.slug))
    expect(merged.entries.map((entry) => entry.guid)).toEqual([
      'letterboxd-watch-3000',
      'letterboxd-review-2000',
      'letterboxd-watch-1500',
      old.guid,
    ])
    expect(merged.added).toHaveLength(3)
  })

  it('adota uma entrada antiga (sem GUID do RSS) pelo link e pela data, sem duplicar', () => {
    const legacy = { ...old, guid: legacyGuid({ slug: 'filme-revisto', watched: '2026-11-28' }), slug: 'filme-revisto', watched: '2026-11-28', link: items[2].link, poster: poster('filme-revisto') }
    const merged = mergeDiary([legacy], items, () => undefined)
    expect(merged.entries.filter((entry) => entry.slug === 'filme-revisto')).toHaveLength(1)
    expect(merged.entries.find((entry) => entry.slug === 'filme-revisto')).toMatchObject({ guid: 'letterboxd-watch-1500', poster: poster('filme-revisto') })
    expect(merged.added.map((entry) => entry.guid)).not.toContain('letterboxd-watch-1500')
  })

  it('é idempotente: juntar o mesmo RSS de novo não muda nada', () => {
    const once = mergeDiary([old], items, (item) => poster(item.slug))
    const twice = mergeDiary(once.entries, items, (item) => poster(item.slug))
    expect(JSON.stringify(twice.entries)).toBe(JSON.stringify(once.entries))
    expect(twice.added).toEqual([])
    expect(twice.updated).toBe(0)
  })

  it('o mesmo filme visto duas vezes são duas entradas (GUIDs diferentes)', () => {
    const again = { ...items[2], guid: 'letterboxd-watch-1600', watched: '2026-11-30', link: 'https://letterboxd.com/pessoa_teste/film/filme-revisto/2/' }
    const merged = mergeDiary([], [items[2], again], () => undefined)
    expect(merged.entries.filter((entry) => entry.slug === 'filme-revisto').map((entry) => entry.guid)).toEqual(['letterboxd-watch-1600', 'letterboxd-watch-1500'])
  })
})
