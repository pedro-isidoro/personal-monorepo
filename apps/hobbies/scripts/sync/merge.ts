/**
 * Peças comuns do merge: ids do site (slugs estáveis), pareamento com os dados já publicados
 * e a trava contra um feed que, de repente, apagaria quase tudo.
 */

/** Slug ASCII, como na exportação original (sem acentos, minúsculas, hífens). */
export function slugify(text: string, maxLength = 60): string {
  return text
    .normalize('NFKD')
    .replace(/[^ -~]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, maxLength)
    .replace(/-+$/g, '')
}

/** Chave de comparação de nomes: sem acentos, caixa ou espaços extras. */
export function naturalKey(...parts: (string | undefined | null)[]): string {
  return parts
    .map((part) =>
      (part ?? '')
        .normalize('NFKD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .join('|')
}

/** Ordem por código de caractere: igual em qualquer máquina (localeCompare depende do ICU). */
export function byCodepoint(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0
}

/** Primeiro id livre: base, base-2, base-3… */
export function uniqueId(base: string, taken: Set<string>): string {
  const root = base || 'item'
  let id = root
  for (let n = 2; taken.has(id); n++) id = `${root}-${n}`
  taken.add(id)
  return id
}

export interface Incoming {
  sourceId: string
  /** Chave para parear com um item antigo, ainda sem sourceId (exportação manual). */
  key: string
  /** Base do id para um item novo. */
  slug: string
}

export interface Assigned<T> {
  id: string
  /** O item publicado antes (pelo sourceId ou pareado pela chave). */
  previous?: T
}

export interface Assignment<T> {
  bySource: Map<string, Assigned<T>>
  /** Itens publicados antes que saem (não estão mais no feed). */
  removed: T[]
}

/**
 * Dá a cada item do feed o id que ele já tem no site: pelo sourceId; senão, pela chave natural de um
 * item antigo sem sourceId (a primeira sincronização adota a exportação manual sem trocar ids nem fotos);
 * senão, um slug novo. Determinístico: a mesma entrada dá sempre os mesmos ids.
 */
export function assignIds<T extends { id: string; sourceId?: string }>(
  existing: T[],
  incoming: Incoming[],
  keyOf: (item: T) => string,
): Assignment<T> {
  const bySourceId = new Map(existing.filter((e) => e.sourceId).map((e) => [e.sourceId as string, e]))
  const legacy = new Map<string, T[]>()
  for (const item of existing.filter((e) => !e.sourceId)) {
    const key = keyOf(item)
    legacy.set(key, [...(legacy.get(key) ?? []), item])
  }

  const taken = new Set(existing.map((e) => e.id))
  const matched = new Set<T>()
  const bySource = new Map<string, Assigned<T>>()
  const ordered = [...incoming].sort((a, b) => byCodepoint(a.sourceId, b.sourceId))

  for (const item of ordered) {
    const known = bySourceId.get(item.sourceId)
    const adopted = known ? undefined : legacy.get(item.key)?.find((candidate) => !matched.has(candidate))
    const previous = known ?? adopted
    if (previous) {
      matched.add(previous)
      bySource.set(item.sourceId, { id: previous.id, previous })
    }
  }
  for (const item of ordered) {
    if (!bySource.has(item.sourceId)) bySource.set(item.sourceId, { id: uniqueId(item.slug, taken) })
  }

  return { bySource, removed: existing.filter((e) => !matched.has(e)) }
}

export class SyncGuardError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'SyncGuardError'
  }
}

/**
 * Um feed que apagaria mais da metade do que está publicado é tratado como falha (conta errada,
 * filtro quebrado…): a fonte fica como estava e a execução avisa.
 */
export function guardShrink(label: string, before: number, removed: number): void {
  if (before >= 5 && removed * 2 > before) {
    throw new SyncGuardError(`${label}: o feed removeria ${removed} de ${before} itens; nada foi alterado`)
  }
}

/** AAAA-MM-DD de uma data ISO. */
export function isoDay(value: string): string {
  return value.slice(0, 10)
}
