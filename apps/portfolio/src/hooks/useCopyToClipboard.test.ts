import { renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useCopyToClipboard } from './useCopyToClipboard'

afterEach(() => {
  vi.unstubAllGlobals()
  Reflect.deleteProperty(navigator, 'clipboard')
  Reflect.deleteProperty(document, 'execCommand')
})

const setClipboard = (writeText: (text: string) => Promise<void>) =>
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })

const setExecCommand = (impl: () => boolean) => {
  const exec = vi.fn(impl)
  Object.defineProperty(document, 'execCommand', { value: exec, configurable: true })
  return exec
}

describe('useCopyToClipboard', () => {
  it('usa a Clipboard API em contexto seguro', async () => {
    vi.stubGlobal('isSecureContext', true)
    const writeText = vi.fn(() => Promise.resolve())
    setClipboard(writeText)
    const { result } = renderHook(() => useCopyToClipboard())
    await expect(result.current('oi@exemplo.com')).resolves.toBe(true)
    expect(writeText).toHaveBeenCalledWith('oi@exemplo.com')
  })

  it('se a Clipboard API falhar, cai para o método legado e limpa o campo temporário', async () => {
    vi.stubGlobal('isSecureContext', true)
    setClipboard(() => Promise.reject(new Error('negado')))
    const exec = setExecCommand(() => true)
    const { result } = renderHook(() => useCopyToClipboard())
    await expect(result.current('oi@exemplo.com')).resolves.toBe(true)
    expect(exec).toHaveBeenCalledWith('copy')
    expect(document.querySelector('textarea')).toBeNull()
  })

  it('fora de contexto seguro, usa o método legado e informa a falha', async () => {
    vi.stubGlobal('isSecureContext', false)
    setExecCommand(() => false)
    const { result } = renderHook(() => useCopyToClipboard())
    await expect(result.current('oi@exemplo.com')).resolves.toBe(false)
  })
})
