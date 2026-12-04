/**
 * GET com tempo limite, novas tentativas e GET condicional. As mensagens de erro usam só o rótulo
 * da fonte e o status HTTP: nunca a URL completa, os cabeçalhos (onde vai o token) ou o corpo.
 */

export type FetchLike = (url: string, init: RequestInit) => Promise<Response>

export interface GetOptions {
  /** Nome da fonte nas mensagens ("BYOS", "Letterboxd"…). */
  label: string
  headers?: Record<string, string>
  /** Validadores da resposta anterior, para o servidor responder 304. */
  etag?: string
  lastModified?: string
  timeoutMs?: number
  /** Novas tentativas depois da primeira (rede, tempo limite, 429 e 5xx). */
  retries?: number
  maxBytes?: number
  fetch?: FetchLike
  sleep?: (ms: number) => Promise<void>
}

export type GetResult =
  | { kind: 'ok'; body: Buffer; contentType: string; etag?: string; lastModified?: string }
  | { kind: 'not-modified' }

export class SyncHttpError extends Error {
  readonly status: number | undefined
  constructor(message: string, status?: number) {
    super(message)
    this.name = 'SyncHttpError'
    this.status = status
  }
}

export const DEFAULT_TIMEOUT_MS = 60_000
export const DEFAULT_RETRIES = 2
const DEFAULT_MAX_BYTES = 15 * 1024 * 1024

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

function retryDelay(attempt: number, response?: Response): number {
  const retryAfter = Number(response?.headers.get('retry-after'))
  if (Number.isFinite(retryAfter) && retryAfter > 0) return Math.min(retryAfter, 60) * 1000
  return 2000 * 2 ** attempt
}

export async function getWithRetry(url: string, options: GetOptions): Promise<GetResult> {
  const {
    label,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    retries = DEFAULT_RETRIES,
    maxBytes = DEFAULT_MAX_BYTES,
    fetch: fetchImpl = fetch,
    sleep = wait,
  } = options
  const headers: Record<string, string> = { 'user-agent': 'hobbies-sync', ...options.headers }
  if (options.etag) headers['if-none-match'] = options.etag
  if (options.lastModified) headers['if-modified-since'] = options.lastModified

  let lastError = new SyncHttpError(`${label}: sem resposta`)
  for (let attempt = 0; attempt <= retries; attempt++) {
    let response: Response | undefined
    try {
      response = await fetchImpl(url, { headers, redirect: 'error', signal: AbortSignal.timeout(timeoutMs) })
    } catch (error) {
      const name = error instanceof Error ? error.name : 'Error'
      lastError = new SyncHttpError(
        name === 'TimeoutError' || name === 'AbortError'
          ? `${label}: tempo limite de ${Math.round(timeoutMs / 1000)} s`
          : `${label}: falha de rede (${name})`,
      )
    }

    if (response) {
      if (response.status === 304) return { kind: 'not-modified' }
      if (response.ok) {
        const body = Buffer.from(await response.arrayBuffer())
        if (body.length > maxBytes) throw new SyncHttpError(`${label}: resposta grande demais`, response.status)
        return {
          kind: 'ok',
          body,
          contentType: response.headers.get('content-type') ?? '',
          etag: response.headers.get('etag') ?? undefined,
          lastModified: response.headers.get('last-modified') ?? undefined,
        }
      }
      lastError = new SyncHttpError(`${label}: HTTP ${response.status}`, response.status)
      // 4xx (menos 408 e 429) não melhora com nova tentativa: token errado, feed desligado…
      const transient = response.status >= 500 || response.status === 408 || response.status === 429
      if (!transient) throw lastError
    }

    if (attempt < retries) await sleep(retryDelay(attempt, response))
  }
  throw lastError
}
