/** Busca sem diferenciar acentos nem maiúsculas. */
export function normalize(text: string) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

export function matchesQuery(query: string, ...fields: (string | undefined)[]) {
  const q = normalize(query.trim())
  if (!q) return true
  return fields.some((f) => f !== undefined && normalize(f).includes(q))
}

export function plural(n: number, one: string, many: string) {
  return `${n.toLocaleString('pt-BR')} ${n === 1 ? one : many}`
}
