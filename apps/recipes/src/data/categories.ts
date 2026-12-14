import type { Category, CategoryId } from './types'

/** As categorias, na ordem dos filtros. Os nomes ficam nos dicionários (src/i18n). */
export const categories: Category[] = [{ id: 'paes' }, { id: 'salgados' }, { id: 'bolos' }, { id: 'doces' }, { id: 'molhos' }, { id: 'recheios' }]

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<CategoryId, Category>

export function isCategoryId(value: string | null): value is CategoryId {
  return value !== null && value in categoryById
}
