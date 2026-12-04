// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { getWithRetry, SyncHttpError, type FetchLike } from './http.ts'

const TOKEN = 'token-super-secreto-1234567890'
const noSleep = async () => {}

function sequence(...steps: (Response | Error)[]): FetchLike & { calls: RequestInit[] } {
  const calls: RequestInit[] = []
  const fn = vi.fn(async (_url: string, init: RequestInit) => {
    calls.push(init)
    const step = steps[Math.min(calls.length - 1, steps.length - 1)]
    if (step instanceof Error) throw step
    return step.clone()
  })
  return Object.assign(fn, { calls })
}

const timeout = () => Object.assign(new Error(`aborted with ${TOKEN}`), { name: 'TimeoutError' })

describe('getWithRetry', () => {
  it('tenta de novo em 5xx e devolve a resposta boa', async () => {
    const fetch = sequence(new Response('x', { status: 503 }), new Response('ok', { status: 200, headers: { etag: '"v1"' } }))
    const result = await getWithRetry('https://api.test/feed', { label: 'BYOS', fetch, sleep: noSleep })
    expect(result).toMatchObject({ kind: 'ok', etag: '"v1"' })
    expect(fetch.calls).toHaveLength(2)
  })

  it('tempo limite em todas as tentativas: erro com o rótulo, sem token, depois de 1 + 2 tentativas', async () => {
    const fetch = sequence(timeout())
    const error = await getWithRetry('https://api.test/feed', { label: 'BYOS', headers: { authorization: `Bearer ${TOKEN}` }, fetch, sleep: noSleep }).catch((e: unknown) => e)
    expect(error).toBeInstanceOf(SyncHttpError)
    expect((error as Error).message).toBe('BYOS: tempo limite de 60 s')
    expect((error as Error).message).not.toContain(TOKEN)
    expect(fetch.calls).toHaveLength(3)
  })

  it('401 não tenta de novo (token errado não melhora)', async () => {
    const fetch = sequence(new Response(`{"detail":"${TOKEN}"}`, { status: 401 }))
    await expect(getWithRetry('https://api.test/feed', { label: 'BYOL', fetch, sleep: noSleep })).rejects.toThrow('BYOL: HTTP 401')
    expect(fetch.calls).toHaveLength(1)
  })

  it('manda os validadores e entende 304', async () => {
    const fetch = sequence(new Response(null, { status: 304 }))
    const result = await getWithRetry('https://rss.test', { label: 'Letterboxd', etag: '"v1"', lastModified: 'Wed, 02 Dec 2026 10:00:00 GMT', fetch, sleep: noSleep })
    expect(result).toEqual({ kind: 'not-modified' })
    expect(fetch.calls[0].headers).toMatchObject({ 'if-none-match': '"v1"', 'if-modified-since': 'Wed, 02 Dec 2026 10:00:00 GMT' })
  })

  it('429 espera o Retry-After antes de tentar de novo', async () => {
    const sleep = vi.fn(noSleep)
    const fetch = sequence(new Response('', { status: 429, headers: { 'retry-after': '7' } }), new Response('ok'))
    await getWithRetry('https://api.test/feed', { label: 'BYOS', fetch, sleep })
    expect(sleep).toHaveBeenCalledWith(7000)
  })

  it('não segue redirecionamentos (o token não vai a outro endereço)', async () => {
    const fetch = sequence(new Response('ok'))
    await getWithRetry('https://api.test/feed', { label: 'BYOS', fetch, sleep: noSleep })
    expect(fetch.calls[0].redirect).toBe('error')
  })
})
