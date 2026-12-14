import { useSyncExternalStore } from 'react'
import { defaultLocale, isLocale, LOCALE_STORAGE_KEY, type Dictionaries, type Locale } from '../lib/i18n'

/*
 * Idioma escolhido, num store do módulo: qualquer componente lê com useLocale() sem
 * precisar de provider em volta do app. A escolha fica no localStorage e no lang do <html>.
 */

const listeners = new Set<() => void>()

let current: Locale = readStored() ?? defaultLocale
applyLang(current)

function readStored(): Locale | null {
  try {
    const saved = localStorage.getItem(LOCALE_STORAGE_KEY)
    return isLocale(saved) ? saved : null
  } catch {
    return null
  }
}

function applyLang(locale: Locale) {
  if (typeof document !== 'undefined') document.documentElement.lang = locale
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const getSnapshot = () => current
const getServerSnapshot = () => defaultLocale

/** Troca o idioma, salva a escolha e atualiza o lang do <html>. */
export function setLocale(next: Locale) {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, next)
  } catch {
    // Armazenamento indisponível (modo privado): o idioma vale só nesta visita.
  }
  applyLang(next)
  if (next === current) return
  current = next
  for (const listener of listeners) listener()
}

export function useLocale() {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return { locale, setLocale }
}

/** Dicionário do idioma atual. */
export function useMessages<T>(dictionaries: Dictionaries<T>): T {
  return dictionaries[useLocale().locale]
}
