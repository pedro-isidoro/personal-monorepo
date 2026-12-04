import { existsSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { ActivityItem, ActivityKind, Book, DiaryEntry, SyncSource, SyncState, Wardrobe } from '../../src/data/types.ts'
import { BYOL_LABEL, buildBooks, parseByolFeed } from './byol.ts'
import { BYOS_LABEL, buildWardrobe, parseByosFeed, wardrobePhotos } from './byos.ts'
import { SchemaVersionError, type ImageJob } from './feed.ts'
import { getWithRetry, SyncHttpError, type FetchLike } from './http.ts'
import { bookCover, downloadImage, feedImageUrl, ImageError, letterboxdPosterUrl, POSTER, WARDROBE_PHOTO, type ImageSpec } from './images.ts'
import { FeedFormatError, legacyGuid, mergeDiary, parseLetterboxdRss, type RssDiaryItem } from './letterboxd.ts'
import { byCodepoint, SyncGuardError } from './merge.ts'
import { assertAllowedKeys, hideTermsFromEnv, PrivacyError } from './privacy.ts'
import { readJson, readNormalized, stableJson, writeIfChanged } from './stable-json.ts'

export const SOURCES: readonly SyncSource[] = ['letterboxd', 'byos', 'byol']
export const LETTERBOXD_RSS_URL = 'https://letterboxd.com/pedro_isidoro/rss/'
export const FEED_PATH = '/api/v1/feed/hobbies'
/** Quantas novidades ficam guardadas (a faixa mostra as mais recentes). */
export const ACTIVITY_LIMIT = 30

export interface SyncIo {
  /** Pasta do app (apps/hobbies). */
  appRoot: string
  env: Record<string, string | undefined>
  now: () => Date
  fetch?: FetchLike
  sleep?: (ms: number) => Promise<void>
  log?: (line: string) => void
}

export interface RunOptions {
  sources: readonly SyncSource[]
  dryRun: boolean
}

export interface SourceReport {
  source: SyncSource
  /** changed: dados novos gravados · unchanged: nada mudou · stale: falhou, o site mantém os dados anteriores · skipped: não configurada. */
  status: 'changed' | 'unchanged' | 'stale' | 'skipped'
  message: string
  details: string[]
}

export interface SyncCache {
  schemaVersion: 1
  letterboxd: { etag?: string; lastModified?: string }
  /** Looks do BYOS deixados fora do site de propósito (ids do BYOS; nunca nomes). */
  byos?: { excludedLooks: string[] }
  /** Versão (do feed) de cada foto já baixada, por caminho no site. */
  images: Record<string, string>
}

interface Outcome {
  source: SyncSource
  dataPath: string
  content: string
  /** Fotos baixadas ou apagadas nesta execução. */
  imagesChanged: boolean
  /** Versões das fotos desta fonte (substitui as do mesmo diretório no cache). */
  imageVersions?: { prefix: string; versions: Record<string, string> }
  letterboxdValidators?: SyncCache['letterboxd']
  excludedLooks?: string[]
  activity: ActivityItem[]
  /** Refs válidos por tipo de novidade desta fonte: novidades de itens que saíram somem. */
  validRefs: Partial<Record<ActivityKind, Set<string>>>
  details: string[]
}

const KNOWN_ERRORS = [SyncHttpError, FeedFormatError, SchemaVersionError, SyncGuardError, PrivacyError, ImageError]

/** Mensagem segura: só erros próprios (que nunca levam token, URL ou corpo); o resto vira o nome do erro. */
export function safeMessage(label: string, error: unknown, secrets: readonly string[]): string {
  const raw = KNOWN_ERRORS.some((kind) => error instanceof kind)
    ? (error as Error).message
    : `${label}: erro inesperado (${error instanceof Error ? error.name : 'desconhecido'})`
  return secrets.filter((secret) => secret.length >= 8).reduce((text, secret) => text.split(secret).join('***'), raw)
}

export function mergeActivity(existing: ActivityItem[], added: ActivityItem[], validRefs: Partial<Record<ActivityKind, Set<string>>>): ActivityItem[] {
  const byId = new Map<string, ActivityItem>()
  for (const item of [...existing, ...added]) {
    const valid = validRefs[item.kind]
    if (valid && !valid.has(item.ref)) continue
    if (!byId.has(item.id)) byId.set(item.id, item)
  }
  for (const item of byId.values()) assertAllowedKeys('activity', item)
  return [...byId.values()]
    .sort((a, b) => (a.date !== b.date ? (a.date < b.date ? 1 : -1) : byCodepoint(a.id, b.id)))
    .slice(0, ACTIVITY_LIMIT)
}

export function emptyState(at: string): SyncState {
  return { schemaVersion: 1, sources: { letterboxd: { updatedAt: at }, byos: { updatedAt: at }, byol: { updatedAt: at } } }
}

export async function runSync(options: RunOptions, io: SyncIo): Promise<SourceReport[]> {
  const data = join(io.appRoot, 'src', 'data')
  const publicDir = join(io.appRoot, 'public')
  const paths = {
    diary: join(data, 'letterboxd-diary.json'),
    wardrobe: join(data, 'wardrobe.json'),
    books: join(data, 'books.json'),
    activity: join(data, 'activity.json'),
    state: join(data, 'sync-state.json'),
    cache: join(data, 'sync-cache.json'),
  }
  const now = io.now()
  const nowIso = now.toISOString().replace(/\.\d{3}Z$/, 'Z')
  const today = nowIso.slice(0, 10)
  const log = io.log ?? (() => {})
  const hideTerms = hideTermsFromEnv(io.env.HOBBIES_HIDE_TERMS)
  const secrets = [io.env.BYOS_FEED_TOKEN, io.env.BYOL_FEED_TOKEN].filter((s): s is string => !!s)

  const state: SyncState = existsSync(paths.state) ? readJson(paths.state) : emptyState(nowIso)
  const cache: SyncCache = existsSync(paths.cache) ? readJson(paths.cache) : { schemaVersion: 1, letterboxd: {}, images: {} }
  const activity: ActivityItem[] = existsSync(paths.activity) ? readJson(paths.activity) : []
  const onDisk = (sitePath: string) => existsSync(join(publicDir, sitePath))

  const fetchOptions = { fetch: io.fetch, sleep: io.sleep }

  /** Baixa as fotos planejadas; devolve as versões que deram certo. Uma foto com problema só fica de fora. */
  async function download(label: string, jobs: ImageJob[], urlOf: (job: ImageJob) => string | null, headers: Record<string, string>, spec: (job: ImageJob) => ImageSpec, details: string[]) {
    const versions: Record<string, string> = {}
    for (const job of jobs) {
      const url = urlOf(job)
      if (!url) {
        details.push(`foto recusada (endereço fora do feed): ${job.sitePath}`)
        continue
      }
      if (options.dryRun) {
        details.push(`baixaria ${job.sitePath}`)
        continue
      }
      try {
        await downloadImage({ label: `${label} (foto)`, url, headers, outPath: join(publicDir, job.sitePath), spec: spec(job), ...fetchOptions })
        versions[job.sitePath] = job.version
        details.push(`foto baixada: ${job.sitePath}`)
      } catch (error) {
        details.push(`foto ignorada: ${job.sitePath} (${safeMessage(label, error, secrets)})`)
      }
    }
    return versions
  }

  function feedConfig(source: 'byos' | 'byol') {
    const prefix = source.toUpperCase()
    const base = io.env[`${prefix}_API_URL`]?.trim()
    const token = io.env[`${prefix}_FEED_TOKEN`]?.trim()
    return base && token ? { base: base.replace(/\/+$/, ''), headers: { authorization: `Bearer ${token}`, accept: 'application/json' } } : null
  }

  function removeOrphans(before: Set<string>, after: Set<string>, details: string[]): boolean {
    let removed = false
    for (const photo of before) {
      if (after.has(photo)) continue
      details.push(`foto removida: ${photo}`)
      if (!options.dryRun && onDisk(photo)) rmSync(join(publicDir, photo))
      removed = true
    }
    return removed
  }

  async function syncLetterboxd(): Promise<Outcome | 'unchanged'> {
    const details: string[] = []
    const response = await getWithRetry(LETTERBOXD_RSS_URL, {
      label: 'Letterboxd',
      etag: cache.letterboxd.etag,
      lastModified: cache.letterboxd.lastModified,
      ...fetchOptions,
    })
    if (response.kind === 'not-modified') return 'unchanged'
    const items = parseLetterboxdRss(response.body.toString('utf8'))
    // Entradas da exportação manual, ainda sem GUID, ganham a identidade "legacy:<slug>:<data>".
    const current = readJson<Omit<DiaryEntry, 'guid'>[]>(paths.diary).map((entry): DiaryEntry =>
      'guid' in entry && typeof entry.guid === 'string' ? (entry as DiaryEntry) : { guid: legacyGuid(entry), ...entry },
    )
    const posterPath = (item: RssDiaryItem) => `/images/films/${item.slug}.webp`

    const missing = [...new Map(items.filter((item) => !onDisk(posterPath(item))).map((item) => [item.slug, item])).values()]
    const jobs: ImageJob[] = missing.map((item) => ({ sitePath: posterPath(item), feedPath: item.posterUrl ?? '', version: '' }))
    await download('Letterboxd', jobs, (job) => letterboxdPosterUrl(job.feedPath), {}, () => POSTER, details)

    const merged = mergeDiary(current, items, (item) => (onDisk(posterPath(item)) ? posterPath(item) : undefined))
    for (const entry of merged.entries) assertAllowedKeys('diary', entry)
    if (merged.added.length) details.push(`${merged.added.length} entrada(s) nova(s) no diário`)
    if (merged.updated) details.push(`${merged.updated} entrada(s) atualizada(s)`)
    return {
      source: 'letterboxd',
      dataPath: paths.diary,
      content: stableJson(merged.entries),
      imagesChanged: details.some((line) => line.startsWith('foto baixada')),
      letterboxdValidators: { etag: response.etag, lastModified: response.lastModified },
      activity: merged.added.map((entry) => ({ id: `film-watched:${entry.guid}`, kind: 'film-watched', date: entry.watched, title: entry.title, ref: entry.guid })),
      validRefs: { 'film-watched': new Set(merged.entries.map((entry) => entry.guid)) },
      details,
    }
  }

  async function syncByos(): Promise<Outcome | 'skipped'> {
    const config = feedConfig('byos')
    if (!config) return 'skipped'
    const details: string[] = []
    const response = await getWithRetry(`${config.base}${FEED_PATH}`, { label: BYOS_LABEL, headers: config.headers, ...fetchOptions })
    if (response.kind !== 'ok') throw new SyncHttpError(`${BYOS_LABEL}: resposta inesperada`)
    const feed = parseByosFeed(response.body.toString('utf8'))
    const current: Wardrobe = readJson(paths.wardrobe)
    const versions = { ...cache.images }
    const excludedLooks = cache.byos?.excludedLooks ?? []
    const context = { hideTerms, since: state.sources.byos?.updatedAt, onDisk, versions, excludedLooks }

    const plan = buildWardrobe(feed, current, context)
    const downloaded = await download(BYOS_LABEL, plan.images, (job) => feedImageUrl(config.base, job.feedPath), config.headers, () => WARDROBE_PHOTO, details)
    const result = buildWardrobe(feed, current, { ...context, versions: { ...versions, ...downloaded } })
    const imagesChanged = Object.keys(downloaded).length > 0 || removeOrphans(wardrobePhotos(current), wardrobePhotos(result.wardrobe), details)
    if (result.removed.length) details.push(`saem do site: ${result.removed.join(', ')}`)
    if (result.skipped) details.push(`${result.skipped} item(ns) do feed não publicado(s) (nome privado, excluído ou dados incompletos)`)
    if (result.newlyExcluded.length) {
      details.push(`${result.newlyExcluded.length} look(s) que já existiam e não estavam no site ficam fora (lista de exclusão em sync-cache.json)`)
    }

    const photoVersions = Object.fromEntries(
      [...feedVersions(feed, 'pieces', result.wardrobe.pieces), ...feedVersions(feed, 'perfumes', result.wardrobe.perfumes)].filter(([path]) => onDisk(path) || options.dryRun),
    )
    const visibleLooks = result.wardrobe.looks.filter((look) => !look.hidden)
    return {
      source: 'byos',
      dataPath: paths.wardrobe,
      content: stableJson(result.wardrobe),
      imagesChanged,
      imageVersions: { prefix: '/images/wardrobe/', versions: photoVersions },
      excludedLooks: [...new Set([...excludedLooks, ...result.newlyExcluded])].sort(byCodepoint),
      activity: result.activity,
      validRefs: { 'look-new': new Set(visibleLooks.map((look) => look.id)), 'piece-new': new Set(result.wardrobe.pieces.map((piece) => piece.id)) },
      details,
    }
  }

  async function syncByol(): Promise<Outcome | 'skipped'> {
    const config = feedConfig('byol')
    if (!config) return 'skipped'
    const details: string[] = []
    const response = await getWithRetry(`${config.base}${FEED_PATH}`, { label: BYOL_LABEL, headers: config.headers, ...fetchOptions })
    if (response.kind !== 'ok') throw new SyncHttpError(`${BYOL_LABEL}: resposta inesperada`)
    const feed = parseByolFeed(response.body.toString('utf8'))
    const current: Book[] = readJson(paths.books)
    const versions = { ...cache.images }
    const context = { hideTerms, since: state.sources.byol?.updatedAt, today, onDisk, versions }

    const plan = buildBooks(feed, current, context)
    const downloaded = await download(BYOL_LABEL, plan.images, (job) => feedImageUrl(config.base, job.feedPath), config.headers, (job) => bookCover(job.focus), details)
    const result = buildBooks(feed, current, { ...context, versions: { ...versions, ...downloaded } })
    const covers = (books: Book[]) => new Set(books.map((book) => book.cover).filter((cover): cover is string => !!cover))
    const imagesChanged = Object.keys(downloaded).length > 0 || removeOrphans(covers(current), covers(result.books), details)
    if (result.removed.length) details.push(`saem do site: ${result.removed.join(', ')}`)
    if (result.skipped) details.push(`${result.skipped} livro(s) do feed não publicado(s)`)

    return {
      source: 'byol',
      dataPath: paths.books,
      content: stableJson(result.books),
      imagesChanged,
      imageVersions: { prefix: '/images/books/', versions: Object.fromEntries(feedVersions(feed, 'books', result.books, 'cover').filter(([path]) => onDisk(path) || options.dryRun)) },
      activity: result.activity,
      validRefs: { 'book-started': new Set(result.books.map((book) => book.id)), 'book-finished': new Set(result.books.map((book) => book.id)) },
      details,
    }
  }

  const runners: Record<SyncSource, () => Promise<Outcome | 'unchanged' | 'skipped'>> = { letterboxd: syncLetterboxd, byos: syncByos, byol: syncByol }
  const settled = await Promise.allSettled(options.sources.map((source) => runners[source]()))

  const reports: SourceReport[] = []
  const nextState: SyncState = structuredClone(state)
  const nextCache: SyncCache = structuredClone(cache)
  let nextActivity = activity

  settled.forEach((result, index) => {
    const source = options.sources[index]
    const label = { letterboxd: 'Letterboxd', byos: BYOS_LABEL, byol: BYOL_LABEL }[source]
    if (result.status === 'rejected') {
      reports.push({ source, status: 'stale', message: `${safeMessage(label, result.reason, secrets)}. O site mantém os dados anteriores.`, details: [] })
      return
    }
    const outcome = result.value
    if (outcome === 'skipped') {
      reports.push({ source, status: 'skipped', message: `${label}: não configurado (URL ou token ausente)`, details: [] })
      return
    }
    if (outcome === 'unchanged') {
      reports.push({ source, status: 'unchanged', message: `${label}: sem mudanças (304)`, details: [] })
      return
    }

    const dataChanged = readNormalized(outcome.dataPath) !== outcome.content
    if (dataChanged && !options.dryRun) writeIfChanged(outcome.dataPath, outcome.content)
    const changed = dataChanged || outcome.imagesChanged
    if (changed) nextState.sources[source] = { updatedAt: nowIso }
    if (outcome.imageVersions) {
      const { prefix, versions } = outcome.imageVersions
      nextCache.images = { ...Object.fromEntries(Object.entries(nextCache.images).filter(([path]) => !path.startsWith(prefix))), ...versions }
    }
    if (outcome.excludedLooks?.length) nextCache.byos = { excludedLooks: outcome.excludedLooks }
    if (outcome.letterboxdValidators && (changed || !nextCache.letterboxd.etag)) {
      nextCache.letterboxd = { etag: outcome.letterboxdValidators.etag, lastModified: outcome.letterboxdValidators.lastModified }
    }
    nextActivity = mergeActivity(nextActivity, outcome.activity, outcome.validRefs)
    reports.push({ source, status: changed ? 'changed' : 'unchanged', message: `${label}: ${changed ? 'dados atualizados' : 'sem mudanças'}`, details: outcome.details })
  })

  nextCache.images = Object.fromEntries(Object.entries(nextCache.images).sort(([a], [b]) => byCodepoint(a, b)))
  if (!options.dryRun) {
    writeIfChanged(paths.activity, stableJson(nextActivity))
    writeIfChanged(paths.state, stableJson(nextState))
    writeIfChanged(paths.cache, stableJson(nextCache))
  }

  for (const report of reports) {
    log(`[${report.status}] ${report.message}`)
    for (const line of report.details) log(`  - ${line}`)
  }
  if (io.env.SYNC_REPORT_PATH && !options.dryRun) writeFileSync(io.env.SYNC_REPORT_PATH, reportMarkdown(reports, nowIso), 'utf8')
  return reports
}

/** Versões das fotos que o site usa, pelo id de origem de cada item. */
function feedVersions(feed: Record<string, unknown>, key: string, items: { sourceId?: string; photo?: string; cover?: string }[], field: 'photo' | 'cover' = 'photo'): [string, string][] {
  const versionBySource = new Map(
    ((feed[key] as { id?: unknown; image?: { version?: unknown } }[]) ?? []).map((item) => [String(item.id), String(item.image?.version ?? '')]),
  )
  return items.flatMap((item) => {
    const path = item[field]
    const version = item.sourceId ? versionBySource.get(item.sourceId) : undefined
    return path && version ? [[path, version] as [string, string]] : []
  })
}

const STATUS_TEXT: Record<SourceReport['status'], string> = { changed: 'atualizado', unchanged: 'sem mudanças', stale: 'falhou (dados anteriores mantidos)', skipped: 'não configurado' }

/** Corpo do PR: o que mudou em cada fonte, para revisão antes do merge. */
export function reportMarkdown(reports: SourceReport[], at: string): string {
  const lines = [`Sincronização de ${at}.`, '', '| Fonte | Resultado |', '|---|---|']
  for (const report of reports) lines.push(`| ${report.source} | ${STATUS_TEXT[report.status]} |`)
  for (const report of reports) {
    lines.push('', `### ${report.source}`, '', report.message)
    for (const detail of report.details) lines.push(`- ${detail}`)
  }
  lines.push('', 'Revise nomes novos e fotos antes do merge: o repositório é público.')
  return `${lines.join('\n')}\n`
}
