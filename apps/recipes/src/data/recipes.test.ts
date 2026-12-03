import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { categories, categoryById, isCategoryId } from './categories'
import { recipeBySlug, recipes } from './recipes'

/** O `yarn test` roda na pasta do app. */
const publicDir = join(process.cwd(), 'public')

describe('categorias', () => {
  it('têm ids únicos e isCategoryId só aceita as existentes', () => {
    expect(new Set(categories.map((c) => c.id)).size).toBe(categories.length)
    expect(isCategoryId('bolos')).toBe(true)
    expect(isCategoryId('receitas')).toBe(false)
    expect(isCategoryId(null)).toBe(false)
  })
})

describe('receitas', () => {
  it('têm slugs únicos e no formato da URL', () => {
    expect(recipes.length).toBeGreaterThan(0)
    expect(recipeBySlug.size).toBe(recipes.length)
    for (const r of recipes) expect(r.slug).toMatch(/^[a-z0-9-]+$/)
  })

  it('cada receita é de uma categoria existente e tem ingredientes e passos', () => {
    for (const r of recipes) {
      expect(categoryById[r.category], r.slug).toBeDefined()
      expect(r.ingredients.flatMap((g) => g.items).length, r.slug).toBeGreaterThan(0)
      expect(r.steps.length, r.slug).toBeGreaterThan(0)
      expect(r.image.alt, r.slug).not.toBe('')
    }
  })

  it('a foto de cada receita existe em public/', () => {
    for (const r of recipes) expect(existsSync(join(publicDir, r.image.src)), r.image.src).toBe(true)
  })

  it('a lista segue a ordem das categorias', () => {
    const order = categories.map((c) => c.id)
    const positions = recipes.map((r) => order.indexOf(r.category))
    expect(positions).toEqual([...positions].sort((a, b) => a - b))
  })
})
