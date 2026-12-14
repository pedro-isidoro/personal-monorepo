/** Idiomas dos três apps. O código é o mesmo do atributo lang do <html>. */
export const locales = ['pt-BR', 'pt-PT', 'en'] as const

export type Locale = (typeof locales)[number]

/** Idioma de quem ainda não escolheu (o conteúdo original dos sites). */
export const defaultLocale: Locale = 'pt-BR'

/** Chave da escolha no localStorage, igual nos três apps. */
export const LOCALE_STORAGE_KEY = 'locale'

/** Nome de cada idioma no próprio idioma, como aparece na lista do seletor. */
export const localeNames: Record<Locale, string> = {
  'pt-BR': 'Português (Brasil)',
  'pt-PT': 'Português (Portugal)',
  en: 'English',
}

/** Rótulo curto, exibido no botão do seletor. */
export const localeShortNames: Record<Locale, string> = {
  'pt-BR': 'PT-BR',
  'pt-PT': 'PT-PT',
  en: 'EN',
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value)
}

/** Um dicionário por idioma, todos com o mesmo formato (o do pt-BR). */
export type Dictionaries<T> = Record<Locale, T>
