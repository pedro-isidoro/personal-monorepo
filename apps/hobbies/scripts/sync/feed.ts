import { FeedFormatError } from './letterboxd.ts'

/** Partes comuns dos feeds do BYOS e do BYOL (schemaVersion 1, docs/api-contracts.md de cada um). */

export const SUPPORTED_SCHEMA_VERSION = 1

export class SchemaVersionError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'SchemaVersionError'
  }
}

export type Json = Record<string, unknown>

export const isObject = (value: unknown): value is Json => typeof value === 'object' && value !== null && !Array.isArray(value)
export const str = (value: unknown): string | undefined => (typeof value === 'string' && value.trim() ? value : undefined)
export const num = (value: unknown): number | undefined => (typeof value === 'number' && Number.isFinite(value) ? value : undefined)
export const int = (value: unknown): number | undefined => (Number.isInteger(value) ? (value as number) : undefined)

/** Lê o corpo, confere a versão e a fonte; devolve o documento ainda sem filtro. */
export function parseFeed(body: string, source: 'byos' | 'byol', label: string): Json {
  let document: unknown
  try {
    document = JSON.parse(body)
  } catch {
    throw new FeedFormatError(`${label}: o feed não é JSON válido`)
  }
  if (!isObject(document)) throw new FeedFormatError(`${label}: formato de feed inesperado`)
  if (document.schemaVersion !== SUPPORTED_SCHEMA_VERSION) {
    throw new SchemaVersionError(`${label}: schemaVersion ${String(document.schemaVersion)} não suportada (esperada ${SUPPORTED_SCHEMA_VERSION})`)
  }
  if (document.source !== source) throw new FeedFormatError(`${label}: o feed não é do ${label}`)
  return document
}

/** Uma lista obrigatória do documento; itens que não são objetos com id são ignorados. */
export function list(document: Json, key: string, label: string): Json[] {
  const value = document[key]
  if (!Array.isArray(value)) throw new FeedFormatError(`${label}: o feed não tem a lista "${key}"`)
  return value.filter((item): item is Json => isObject(item) && typeof item.id === 'string' && item.id.length > 0)
}

export interface FeedImageRef {
  path: string
  version: string
  framing?: { x: number; y: number; zoom: number; fit: 'Cover' | 'Contain' }
}

export function feedImage(value: unknown): FeedImageRef | undefined {
  if (!isObject(value)) return undefined
  const path = str(value.path)
  const version = str(value.version)
  if (!path || !version) return undefined
  const framing = isObject(value.framing) ? value.framing : undefined
  const x = num(framing?.x)
  const y = num(framing?.y)
  const zoom = num(framing?.zoom)
  return {
    path,
    version,
    framing:
      x !== undefined && y !== undefined && zoom !== undefined
        ? { x, y, zoom, fit: framing?.fit === 'Contain' ? 'Contain' : 'Cover' }
        : undefined,
  }
}

/** Pedaço de uma imagem a baixar. */
export interface ImageJob {
  /** Caminho no site, ex.: "/images/wardrobe/x.webp". */
  sitePath: string
  /** Caminho no feed (mesma API, mesmo token). */
  feedPath: string
  version: string
  focus?: { x: number; y: number; zoom: number }
}

export interface ImageContext {
  /** O arquivo do site já existe (public/…). */
  onDisk: (sitePath: string) => boolean
  /** Versão de cada foto já baixada (sync-cache.json). */
  versions: Record<string, string>
}

/**
 * Decide a foto de um item: baixa se o arquivo não existe ou se a versão mudou. Um arquivo que existe
 * sem versão registrada (exportação manual) é adotado como está.
 */
export function planImage(context: ImageContext, sitePath: string, image: FeedImageRef | undefined, jobs: ImageJob[], focus?: ImageJob['focus']): boolean {
  if (!image) return false
  const onDisk = context.onDisk(sitePath)
  const known = context.versions[sitePath]
  if (!onDisk || (known !== undefined && known !== image.version)) {
    jobs.push({ sitePath, feedPath: image.path, version: image.version, focus })
  }
  return onDisk
}
