import type { Category, CategoryId } from './types'

/** As categorias, na ordem dos filtros. */
export const categories: Category[] = [
  { id: 'paes', label: 'Pães', singular: 'Pão' },
  { id: 'salgados', label: 'Salgados', singular: 'Salgado' },
  { id: 'bolos', label: 'Bolos', singular: 'Bolo' },
  { id: 'doces', label: 'Doces', singular: 'Doce' },
  { id: 'molhos', label: 'Molhos', singular: 'Molho' },
  { id: 'recheios', label: 'Recheios', singular: 'Recheio' },
]

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<CategoryId, Category>

export function isCategoryId(value: string | null): value is CategoryId {
  return value !== null && value in categoryById
}
