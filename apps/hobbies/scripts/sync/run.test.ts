// @vitest-environment node
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import sharp from 'sharp'
import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import type { SyncSource } from '../../src/data/types.ts'
import { parseArgs } from './index.ts'
import { LETTERBOXD_RSS_URL, runSync, type SyncIo } from './run.ts'

const fixtures = join(import.meta.dirname, '__fixtures__')
const fixture = (name: string) => readFileSync(join(fixtures, name), 'utf8')
const BYOS_TOKEN = 'byos-token-que-nunca-aparece-0001'
const BYOL_TOKEN = 'byol-token-que-nunca-aparece-0002'
const BYOS = 'https://byos.api.test'
const BYOL = 'https://byol.api.test'

let png: Buffer
beforeAll(async () => {
  png = await sharp({ create: { width: 40, height: 60, channels: 3, background: '#c0a080' } }).png().toBuffer()
})

type Route = (url: string, init: RequestInit) => Response | Promise<Response>
interface Call {
  url: string
  authorization?: string
}

let root: string
let routes: Record<string, Route>
let calls: Call[]

function io(env: Record<string, string> = {}): SyncIo {
  return {
    appRoot: root,
    env: { BYOS_API_URL: BYOS, BYOS_FEED_TOKEN: BYOS_TOKEN, BYOL_API_URL: BYOL, BYOL_FEED_TOKEN: BYOL_TOKEN, HOBBIES_HIDE_TERMS: 'secreta', ...env },
    now: () => new Date('2026-12-04T15:00:00Z'),
    sleep: async () => {},
    fetch: async (url, init) => {
      const headers = (init.headers ?? {}) as Record<string, string>
      calls.push({ url, authorization: headers.authorization })
      // O prefixo mais longo vence (uma foto específica antes da rota genérica de fotos).
      const route = Object.entries(routes)
        .filter(([prefix]) => url.startsWith(prefix))
        .sort(([a], [b]) => b.length - a.length)[0]?.[1]
      return route ? route(url, init) : new Response('não encontrado', { status: 404 })
    },
  }
}

const run = (sources: SyncSource[] = ['letterboxd', 'byos', 'byol'], env?: Record<string, string>, dryRun = false) => runSync({ sources, dryRun }, io(env))
const data = (name: string) => readFileSync(join(root, 'src', 'data', name), 'utf8')
const maybe = (name: string) => (existsSync(join(root, 'src', 'data', name)) ? data(name) : null)
const json = <T,>(name: string): T => JSON.parse(data(name)) as T
const snapshot = () =>
  Object.fromEntries(['letterboxd-diary.json', 'wardrobe.json', 'books.json', 'activity.json', 'sync-state.json', 'sync-cache.json'].map((name) => [name, maybe(name)]))

const image = () => new Response(new Uint8Array(png), { headers: { 'content-type': 'image/png' } })

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'hobbies-sync-'))
  mkdirSync(join(root, 'src', 'data'), { recursive: true })
  for (const dir of ['films', 'books', 'wardrobe']) mkdirSync(join(root, 'public', 'images', dir), { recursive: true })
  const write = (name: string, value: unknown) => writeFileSync(join(root, 'src', 'data', name), `${JSON.stringify(value, null, 2)}\n`)
  write('letterboxd-diary.json', [])
  write('wardrobe.json', { looks: [], pieces: [], perfumes: [] })
  write('books.json', [])
  write('activity.json', [])
  write('sync-state.json', {
    schemaVersion: 1,
    sources: { letterboxd: { updatedAt: '2026-12-02T00:00:00Z' }, byos: { updatedAt: '2026-12-02T00:00:00Z' }, byol: { updatedAt: '2026-12-02T00:00:00Z' } },
  })
  calls = []
  routes = {
    [LETTERBOXD_RSS_URL]: () => new Response(fixture('letterboxd-rss.xml'), { headers: { 'content-type': 'application/rss+xml' } }),
    'https://a.ltrbxd.com/': image,
    [`${BYOS}/api/v1/feed/hobbies/images/`]: image,
    [`${BYOS}/api/v1/feed/hobbies`]: () => new Response(fixture('byos-feed.v1.json'), { headers: { 'content-type': 'application/json' } }),
    [`${BYOL}/api/v1/feed/hobbies/images/`]: image,
    [`${BYOL}/api/v1/feed/hobbies`]: () => new Response(fixture('byol-feed.v1.json'), { headers: { 'content-type': 'application/json' } }),
  }
})

afterEach(() => rmSync(root, { recursive: true, force: true }))

describe('runSync', () => {
  it('atualiza as três fontes, baixa as fotos e registra novidades', async () => {
    const reports = await run()

    expect(reports.map((report) => [report.source, report.status])).toEqual([
      ['letterboxd', 'changed'],
      ['byos', 'changed'],
      ['byol', 'changed'],
    ])
    expect(json<unknown[]>('letterboxd-diary.json')).toHaveLength(3)
    expect(existsSync(join(root, 'public', 'images', 'films', 'filme-novo.webp'))).toBe(true)
    expect(existsSync(join(root, 'public', 'images', 'wardrobe', 'calca-de-sarja.webp'))).toBe(true)
    expect(existsSync(join(root, 'public', 'images', 'books', 'livro-antigo.webp'))).toBe(true)
    const covers = await sharp(join(root, 'public', 'images', 'books', 'livro-antigo.webp')).metadata()
    expect([covers.format, covers.width, covers.height]).toEqual(['webp', 360, 540])
    expect(json<{ id: string }[]>('activity.json').map((item) => item.id)).toEqual([
      'book-started:livro-em-leitura:2026-12',
      'look-new:look-do-domingo',
      'piece-new:relogio-novo',
      'film-watched:letterboxd-watch-3000',
      'film-watched:letterboxd-review-2000',
      'film-watched:letterboxd-watch-1500',
    ])
    expect(json<{ sources: Record<string, { updatedAt: string }> }>('sync-state.json').sources.byos.updatedAt).toBe('2026-12-04T15:00:00Z')
  })

  it('é idempotente: a segunda execução não muda nenhum byte', async () => {
    await run()
    const first = snapshot()
    const reports = await run()
    expect(reports.every((report) => report.status === 'unchanged')).toBe(true)
    expect(snapshot()).toEqual(first)
  })

  it('o token só vai para a API da própria fonte (nunca para o Letterboxd ou o CDN)', async () => {
    await run()
    for (const call of calls) {
      if (call.url.startsWith(BYOS)) expect(call.authorization).toBe(`Bearer ${BYOS_TOKEN}`)
      else if (call.url.startsWith(BYOL)) expect(call.authorization).toBe(`Bearer ${BYOL_TOKEN}`)
      else expect(call.authorization).toBeUndefined()
    }
    // O pôster fora do CDN do Letterboxd nunca é pedido.
    expect(calls.some((call) => call.url.startsWith('https://example.com'))).toBe(false)
  })

  it('304 do Letterboxd: nada muda', async () => {
    routes[LETTERBOXD_RSS_URL] = () => new Response(null, { status: 304 })
    const [report] = await run(['letterboxd'])
    expect(report.status).toBe('unchanged')
    expect(json<unknown[]>('letterboxd-diary.json')).toEqual([])
  })

  it('XML quebrado: o diário fica como estava e as outras fontes seguem', async () => {
    await run(['letterboxd'])
    const before = data('letterboxd-diary.json')
    routes[LETTERBOXD_RSS_URL] = () => new Response(fixture('letterboxd-rss-malformed.xml'))
    const reports = await run()
    expect(reports.find((report) => report.source === 'letterboxd')).toMatchObject({ status: 'stale', message: expect.stringContaining('RSS inválido') })
    expect(data('letterboxd-diary.json')).toBe(before)
    expect(reports.find((report) => report.source === 'byos')?.status).toBe('changed')
  })

  it('BYOS fora do ar (5xx em todas as tentativas): fonte stale, dados mantidos, sem token na mensagem nem no relatório', async () => {
    routes[`${BYOS}/api/v1/feed/hobbies`] = () => new Response(`erro com ${BYOS_TOKEN}`, { status: 503 })
    const reportPath = join(root, 'report.md')
    const reports = await run(['byos', 'byol'], { SYNC_REPORT_PATH: reportPath })
    const byos = reports.find((report) => report.source === 'byos')!
    expect(byos.status).toBe('stale')
    expect(byos.message).toContain('BYOS: HTTP 503')
    expect(calls.filter((call) => call.url === `${BYOS}/api/v1/feed/hobbies`)).toHaveLength(3)
    expect(json('wardrobe.json')).toEqual({ looks: [], pieces: [], perfumes: [] })
    const report = readFileSync(reportPath, 'utf8')
    for (const text of [JSON.stringify(reports), report]) {
      expect(text).not.toContain(BYOS_TOKEN)
      expect(text).not.toContain(BYOL_TOKEN)
    }
    expect(reports.find((report) => report.source === 'byol')?.status).toBe('changed')
  })

  it('tempo limite: a fonte fica stale com a mensagem do tempo limite', async () => {
    routes[`${BYOL}/api/v1/feed/hobbies`] = () => {
      throw Object.assign(new Error(`abortado ${BYOL_TOKEN}`), { name: 'TimeoutError' })
    }
    const [report] = await run(['byol'])
    expect(report).toMatchObject({ status: 'stale', message: expect.stringContaining('tempo limite de 60 s') })
    expect(report.message).not.toContain(BYOL_TOKEN)
  })

  it('outra schemaVersion é recusada', async () => {
    routes[`${BYOL}/api/v1/feed/hobbies`] = () => new Response(fixture('byol-feed.v1.json').replace('"schemaVersion": 1', '"schemaVersion": 2'))
    const [report] = await run(['byol'])
    expect(report).toMatchObject({ status: 'stale', message: expect.stringContaining('schemaVersion 2 não suportada') })
    expect(json('books.json')).toEqual([])
  })

  it('foto com problema fica de fora; o resto é publicado', async () => {
    routes[`${BYOS}/api/v1/feed/hobbies/images/pieces/00000000-0000-0000-0000-00000000a002`] = () => new Response('<html>', { headers: { 'content-type': 'text/html' } })
    const [report] = await run(['byos'])
    expect(report.status).toBe('changed')
    expect(report.details.some((line) => line.startsWith('foto ignorada: /images/wardrobe/calca-de-sarja.webp'))).toBe(true)
    const pieces = json<{ pieces: { id: string; photo?: string }[] }>('wardrobe.json').pieces
    expect(pieces.find((piece) => piece.id === 'calca-de-sarja')?.photo).toBeUndefined()
    expect(pieces.find((piece) => piece.id === 'camisa-de-linho')?.photo).toBe('/images/wardrobe/camisa-de-linho.webp')
  })

  it('um item que sai do feed sai do site, com a foto; a novidade dele também', async () => {
    await run(['byos'])
    const feed = JSON.parse(fixture('byos-feed.v1.json'))
    feed.looks = feed.looks.filter((look: { name: string }) => look.name !== 'Look do Domingo')
    feed.pieces = feed.pieces.filter((piece: { name: string }) => piece.name !== 'Relógio Novo')
    routes[`${BYOS}/api/v1/feed/hobbies`] = () => new Response(JSON.stringify(feed))
    const [report] = await run(['byos'])
    expect(report.details).toContain('saem do site: Look do Domingo, Relógio Novo')
    expect(json<{ id: string }[]>('activity.json')).toEqual([])
  })

  it('primeira sincronização depois da exportação manual: looks antigos fora do site ficam na lista de exclusão', async () => {
    writeFileSync(
      join(root, 'src', 'data', 'wardrobe.json'),
      JSON.stringify({ looks: [{ id: 'outro', name: 'Outro Look', wears: 0, pieces: [] }], pieces: [], perfumes: [] }),
    )
    const [report] = await run(['byos'])
    expect(report.details.some((line) => line.startsWith('2 look(s) que já existiam'))).toBe(true)
    expect(json<{ byos: { excludedLooks: string[] } }>('sync-cache.json').byos.excludedLooks).toEqual([
      '00000000-0000-0000-0000-00000000c001',
      '00000000-0000-0000-0000-00000000c002',
    ])
    expect(data('wardrobe.json')).not.toContain('Look de Sexta')
    expect(data('sync-cache.json')).not.toContain('Look de Sexta')

    const first = snapshot()
    expect((await run(['byos']))[0].status).toBe('unchanged')
    expect(snapshot()).toEqual(first)
  })

  it('--dry-run não grava nada', async () => {
    const before = snapshot()
    const reports = await run(undefined, undefined, true)
    expect(reports.every((report) => report.status === 'changed')).toBe(true)
    expect(snapshot()).toEqual(before)
    expect(existsSync(join(root, 'public', 'images', 'films', 'filme-novo.webp'))).toBe(false)
  })

  it('fonte sem URL ou token é pulada', async () => {
    const [report] = await runSync({ sources: ['byos'], dryRun: false }, { ...io(), env: {} })
    expect(report.status).toBe('skipped')
    expect(calls).toEqual([])
  })
})

describe('parseArgs', () => {
  it('todas as fontes por padrão; --source filtra; --dry-run', () => {
    expect(parseArgs([])).toEqual({ sources: ['letterboxd', 'byos', 'byol'], dryRun: false })
    expect(parseArgs(['--source=byol', '--source=letterboxd', '--dry-run'])).toEqual({ sources: ['letterboxd', 'byol'], dryRun: true })
    expect(parseArgs(['--source=byos,byol'])).toEqual({ sources: ['byos', 'byol'], dryRun: false })
  })

  it('recusa fonte ou opção desconhecida', () => {
    expect(() => parseArgs(['--source=tmdb'])).toThrow('fonte desconhecida')
    expect(() => parseArgs(['--force'])).toThrow('opção desconhecida')
  })
})
