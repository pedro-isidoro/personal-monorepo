import type { Ingredient, Recipe } from '../data/types'

/** Texto corrido do ingrediente: "200 ml de leite (morno)". */
export function ingredientText({ qty, item, note }: Ingredient): string {
  return [qty, item, note].filter(Boolean).join(' ')
}

export function ingredientCount(recipe: Recipe): number {
  return recipe.ingredients.reduce((total, group) => total + group.items.length, 0)
}

export function plural(count: number, one: string, many: string): string {
  return `${count} ${count === 1 ? one : many}`
}

/** Minúsculas e sem acentos: "Açúcar" encontra "acucar". */
export function normalize(value: string): string {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

export interface SearchResult {
  recipe: Recipe
  /** Ingredientes que bateram com a busca, para mostrar no card. */
  ingredientHits: string[]
}

/**
 * Cada palavra digitada precisa aparecer no título ou em algum ingrediente.
 * Busca vazia devolve tudo, sem destaques.
 */
export function searchRecipes(list: Recipe[], query: string): SearchResult[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean)
  if (terms.length === 0) return list.map((recipe) => ({ recipe, ingredientHits: [] }))

  const results: SearchResult[] = []
  for (const recipe of list) {
    const title = normalize(recipe.title)
    const lines = recipe.ingredients.flatMap((g) => g.items.map(ingredientText))
    const normalizedLines = lines.map(normalize)
    const everyTermFound = terms.every((t) => title.includes(t) || normalizedLines.some((l) => l.includes(t)))
    if (!everyTermFound) continue
    // Primeiro os ingredientes que batem com mais palavras ("açúcar mascavo" antes de "açúcar cristal").
    const ingredientHits = lines
      .map((line, i) => ({ line, score: terms.filter((t) => normalizedLines[i].includes(t)).length }))
      .filter((hit) => hit.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((hit) => hit.line)
    results.push({ recipe, ingredientHits })
  }
  return results
}
