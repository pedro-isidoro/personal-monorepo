import { defaultLocale, type Locale } from '@personal/shared/lib/i18n'

/** Busca sem diferenciar acentos nem maiúsculas. */
export function normalize(text: string) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

export function matchesQuery(query: string, ...fields: (string | undefined)[]) {
  const q = normalize(query.trim())
  if (!q) return true
  return fields.some((f) => f !== undefined && normalize(f).includes(q))
}

/** "1 livro", "1.234 filmes": o número sai no formato do idioma. */
export function plural(n: number, one: string, many: string, locale: Locale = defaultLocale) {
  return `${n.toLocaleString(locale)} ${n === 1 ? one : many}`
}
