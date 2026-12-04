import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

/**
 * JSON estável: 2 espaços, chaves na ordem em que os objetos são montados (sempre a mesma),
 * campos `undefined` omitidos e uma quebra de linha no fim. A mesma entrada dá sempre os mesmos bytes.
 */
export function stableJson(value: unknown): string {
  return `${JSON.stringify(value, null, 2)}\n`
}

/** Lê um JSON do disco (aceita CRLF, como o checkout no Windows). */
export function readJson<T>(path: string): T {
  return JSON.parse(readFileSync(path, 'utf8')) as T
}

/** Conteúdo atual com LF, ou null se o arquivo não existe. */
export function readNormalized(path: string): string | null {
  return existsSync(path) ? readFileSync(path, 'utf8').replace(/\r\n/g, '\n') : null
}

/** Grava só se o conteúdo mudou (ignorando CRLF/LF). Devolve true quando gravou. */
export function writeIfChanged(path: string, content: string): boolean {
  if (readNormalized(path) === content) return false
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, content, 'utf8')
  return true
}
