import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useTheme } from './use-theme'

type Listener = (event: MediaQueryListEvent) => void

/** matchMedia controlável: guarda o listener para simular a troca de tema do sistema. */
function mockSystemTheme() {
  let listener: Listener | null = null
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        addEventListener: (_: string, l: Listener) => (listener = l),
        removeEventListener: () => (listener = null),
      }) as unknown as MediaQueryList,
  )
  return (dark: boolean) => act(() => listener?.({ matches: dark } as MediaQueryListEvent))
}

afterEach(() => vi.restoreAllMocks())

describe('useTheme', () => {
  it('começa no tema que o script do index.html já aplicou', () => {
    document.documentElement.classList.add('dark')
    const { result } = renderHook(() => useTheme())
    expect(result.current.theme).toBe('dark')
  })

  it('alterna o tema, atualiza a classe do <html> e salva a escolha', () => {
    const { result } = renderHook(() => useTheme())
    expect(result.current.theme).toBe('light')

    act(() => result.current.toggle())
    expect(result.current.theme).toBe('dark')
    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('theme')).toBe('dark')

    act(() => result.current.toggle())
    expect(document.documentElement).not.toHaveClass('dark')
    expect(localStorage.getItem('theme')).toBe('light')
  })

  it('sem escolha salva, acompanha o tema do sistema', () => {
    const setSystemDark = mockSystemTheme()
    const { result } = renderHook(() => useTheme())
    setSystemDark(true)
    expect(result.current.theme).toBe('dark')
  })

  it('com escolha salva, ignora a troca do sistema', () => {
    const setSystemDark = mockSystemTheme()
    localStorage.setItem('theme', 'light')
    const { result } = renderHook(() => useTheme())
    setSystemDark(true)
    expect(result.current.theme).toBe('light')
  })
})
