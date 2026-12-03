import { describe, expect, it } from 'vitest'
import type { Recipe } from '../data/types'
import { ingredientCount, ingredientText, normalize, plural, searchRecipes } from './recipes'

const recipe = (slug: string, title: string, items: string[][]): Recipe => ({
  slug,
  title,
  category: 'doces',
  image: { src: `/images/recipes/${slug}.webp`, alt: '' },
  ingredients: items.map((group) => ({ items: group.map((item) => ({ item })) })),
  steps: ['Misture tudo.'],
})

const brigadeiro = recipe('brigadeiro', 'Brigadeiro', [['leite condensado', 'chocolate em pó', 'manteiga']])
const bolo = recipe('bolo', 'Bolo de Cenoura', [['cenoura', 'açúcar cristal', 'ovos'], ['açúcar mascavo', 'chocolate em pó']])
const list = [brigadeiro, bolo]

describe('ingredientText e ingredientCount', () => {
  it('lê medida, item e observação numa frase só', () => {
    expect(ingredientText({ qty: '200 ml', item: 'de leite', note: '(morno)' })).toBe('200 ml de leite (morno)')
    expect(ingredientText({ item: 'sal a gosto' })).toBe('sal a gosto')
  })

  it('soma os ingredientes de todos os grupos', () => {
    expect(ingredientCount(bolo)).toBe(5)
  })
})

describe('plural e normalize', () => {
  it('plural usa o singular só para 1', () => {
    expect(plural(1, 'receita', 'receitas')).toBe('1 receita')
    expect(plural(3, 'receita', 'receitas')).toBe('3 receitas')
  })

  it('normalize tira acentos: "Açúcar" encontra "acucar"', () => {
    expect(normalize('Açúcar')).toBe('acucar')
  })
})

describe('searchRecipes', () => {
  it('busca vazia devolve tudo, sem destaques', () => {
    expect(searchRecipes(list, '  ')).toEqual([
      { recipe: brigadeiro, ingredientHits: [] },
      { recipe: bolo, ingredientHits: [] },
    ])
  })

  it('acha pelo título sem diferenciar acentos nem maiúsculas', () => {
    const results = searchRecipes(list, 'CENOURA')
    expect(results.map((r) => r.recipe.slug)).toEqual(['bolo'])
  })

  it('cada palavra precisa aparecer no título ou em algum ingrediente', () => {
    expect(searchRecipes(list, 'chocolate cenoura').map((r) => r.recipe.slug)).toEqual(['bolo'])
    expect(searchRecipes(list, 'chocolate limão')).toEqual([])
  })

  it('lista primeiro os ingredientes que batem com mais palavras', () => {
    const [result] = searchRecipes([bolo], 'acucar mascavo')
    expect(result.ingredientHits).toEqual(['açúcar mascavo', 'açúcar cristal'])
  })
})
