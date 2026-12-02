import type { CategoryId } from '../data/types'

export const routes = {
  home: '/',
  /** Lista de uma categoria: /bolos. */
  category: (id: CategoryId) => `/${id}`,
  /** Receita aberta por cima da lista; com categoria, a lista de trás continua filtrada: /bolos/receitas/bolo-de-chocolate. */
  recipe: (slug: string, category?: CategoryId) => `${category ? `/${category}` : ''}/receitas/${slug}`,
} as const
