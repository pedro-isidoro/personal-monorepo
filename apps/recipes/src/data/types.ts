export type CategoryId = 'paes' | 'salgados' | 'bolos' | 'doces' | 'molhos' | 'recheios'

export interface Category {
  id: CategoryId
  /** Nome no plural, como aparece nos filtros. */
  label: string
  /** Nome no singular, usado na etiqueta do card. */
  singular: string
}

/**
 * Um ingrediente. `qty` é a medida exatamente como está na receita
 * (fica em destaque); `item` completa a frase. Lido junto: "200 ml de leite".
 */
export interface Ingredient {
  qty?: string
  item: string
  /** Observação curta, em tom mais discreto. Ex.: "(quase derretendo)". */
  note?: string
}

/** Grupo de ingredientes. Sem título quando a receita é de uma parte só. */
export interface IngredientGroup {
  title?: string
  items: Ingredient[]
}

export interface Recipe {
  /** Usado na URL (/receitas/<slug>) e no nome da foto. */
  slug: string
  title: string
  category: CategoryId
  image: {
    src: string
    alt: string
    /** Enquadramento no card (object-position). Padrão: centro. */
    position?: string
  }
  ingredients: IngredientGroup[]
  /** Passos na ordem. Cada item vira um passo numerado. */
  steps: string[]
  /** Dicas e variações que a receita original traz. */
  tips?: string[]
  /** O que a receita original não anotou (ex.: tempo de forno). Aparece como aviso. */
  pending?: string[]
}
