/**
 * Setup comum dos testes (Vitest + jsdom) dos três apps e deste pacote.
 * Matchers do jest-dom, limpeza entre testes e as APIs do navegador que o jsdom não tem.
 */
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'
import { setLocale } from '../hooks/use-locale'
import { defaultLocale } from '../lib/i18n'

afterEach(() => {
  cleanup()
  // O idioma fica num store do módulo: volta ao padrão antes de limpar o que ele salvou.
  setLocale(defaultLocale)
  localStorage.clear()
  document.documentElement.className = ''
})

/** prefers-color-scheme etc.: começa sempre em "não casa". */
if (!window.matchMedia) {
  window.matchMedia = vi.fn((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(() => false),
  })) as unknown as typeof window.matchMedia
}

class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}

// Radix (tooltip, tabs) e o realce de seção do portfólio.
globalThis.ResizeObserver ??= NoopObserver as unknown as typeof ResizeObserver
globalThis.IntersectionObserver ??= NoopObserver as unknown as typeof IntersectionObserver

Element.prototype.scrollIntoView ??= function scrollIntoView() {}
Element.prototype.hasPointerCapture ??= () => false
Element.prototype.releasePointerCapture ??= function releasePointerCapture() {}
window.scrollTo = (() => {}) as typeof window.scrollTo
