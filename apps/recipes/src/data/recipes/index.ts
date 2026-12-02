import type { Recipe } from '../types'
import { bolos } from './bolos'
import { doces } from './doces'
import { molhos } from './molhos'
import { paes } from './paes'
import { recheios } from './recheios'
import { salgados } from './salgados'

/** Todas as receitas, na ordem das categorias. */
export const recipes: Recipe[] = [...paes, ...salgados, ...bolos, ...doces, ...molhos, ...recheios]

export const recipeBySlug = new Map(recipes.map((r) => [r.slug, r]))
