import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import sharp from 'sharp'
import { getWithRetry, type FetchLike } from './http.ts'

/**
 * Fotos baixadas pela sincronização, convertidas para WebP nos tamanhos que o site já usa:
 * pôster 300×450 e capa 360×540 (recortados), roupa e perfume até 600×750 (o enquadramento fica no CSS).
 */

export type ImageSpec =
  | { mode: 'cover'; width: number; height: number; focus?: { x: number; y: number; zoom: number } }
  | { mode: 'inside'; width: number; height: number }

export const POSTER: ImageSpec = { mode: 'cover', width: 300, height: 450 }
export const WARDROBE_PHOTO: ImageSpec = { mode: 'inside', width: 600, height: 750 }
export const bookCover = (focus?: { x: number; y: number; zoom: number }): ImageSpec => ({ mode: 'cover', width: 360, height: 540, focus })

const ACCEPTED = /^image\/(jpeg|png|webp|gif|avif)\b/i

// Sem cache de arquivos: no Windows ele segura o arquivo aberto (e uma execução converte cada foto uma vez só).
sharp.cache(false)

export class ImageError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ImageError'
  }
}

/** Converte a imagem baixada. Com foco, recorta em volta do ponto focal (em %), como o enquadramento do app. */
export async function toWebp(input: Buffer, spec: ImageSpec): Promise<Buffer> {
  const base = sharp(input, { failOn: 'error' }).rotate()
  if (spec.mode === 'inside') {
    return base.resize({ width: spec.width, height: spec.height, fit: 'inside', withoutEnlargement: true }).webp({ quality: 72 }).toBuffer()
  }
  if (!spec.focus) {
    return base.resize({ width: spec.width, height: spec.height, fit: 'cover' }).webp({ quality: 72 }).toBuffer()
  }
  const oriented = await base.toBuffer({ resolveWithObject: true })
  const { width: iw, height: ih } = oriented.info
  const scale = Math.max(spec.width / iw, spec.height / ih) * Math.max(1, spec.focus.zoom)
  const rw = Math.max(spec.width, Math.round(iw * scale))
  const rh = Math.max(spec.height, Math.round(ih * scale))
  const clamp = (value: number, max: number) => Math.min(Math.max(0, Math.round(value)), max)
  const left = clamp((spec.focus.x / 100) * rw - spec.width / 2, rw - spec.width)
  const top = clamp((spec.focus.y / 100) * rh - spec.height / 2, rh - spec.height)
  return sharp(oriented.data)
    .resize(rw, rh)
    .extract({ left, top, width: spec.width, height: spec.height })
    .webp({ quality: 72 })
    .toBuffer()
}

export interface DownloadOptions {
  label: string
  url: string
  headers?: Record<string, string>
  outPath: string
  spec: ImageSpec
  fetch?: FetchLike
  sleep?: (ms: number) => Promise<void>
}

/** Baixa, valida o tipo, converte e grava. Lança ImageError/SyncHttpError; quem chama decide pular a foto. */
export async function downloadImage(options: DownloadOptions): Promise<void> {
  const result = await getWithRetry(options.url, {
    label: options.label,
    headers: options.headers,
    fetch: options.fetch,
    sleep: options.sleep,
    maxBytes: 10 * 1024 * 1024,
  })
  if (result.kind !== 'ok') throw new ImageError(`${options.label}: resposta sem imagem`)
  if (!ACCEPTED.test(result.contentType)) throw new ImageError(`${options.label}: tipo de arquivo não aceito`)
  let webp: Buffer
  try {
    webp = await toWebp(result.body, options.spec)
  } catch {
    throw new ImageError(`${options.label}: imagem inválida`)
  }
  mkdirSync(dirname(options.outPath), { recursive: true })
  writeFileSync(options.outPath, webp)
}

/**
 * URL de uma foto do feed: só caminhos relativos do próprio feed, na mesma API. Um caminho absoluto ou
 * fora do feed é recusado, para o token nunca ir a outro endereço.
 */
export function feedImageUrl(baseUrl: string, path: unknown, prefix = '/api/v1/feed/hobbies/images/'): string | null {
  if (typeof path !== 'string' || !path.startsWith(prefix) || path.includes('..') || /[?#\\]/.test(path)) return null
  const base = new URL(baseUrl)
  const url = new URL(path, base)
  return url.origin === base.origin ? url.toString() : null
}

/** Pôsteres do Letterboxd: só o CDN de imagens dele, em https. */
export function letterboxdPosterUrl(src: string | undefined): string | null {
  if (!src) return null
  try {
    const url = new URL(src)
    return url.protocol === 'https:' && url.hostname === 'a.ltrbxd.com' ? url.toString() : null
  } catch {
    return null
  }
}
