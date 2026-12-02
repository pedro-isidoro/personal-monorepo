import { useCallback, useEffect, useState } from 'react'

interface Saved {
  ingredients: string[]
  steps: number[]
}

const key = (slug: string) => `receita:${slug}`

function load(slug: string): Saved {
  try {
    const raw = localStorage.getItem(key(slug))
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Saved>
      return { ingredients: parsed.ingredients ?? [], steps: parsed.steps ?? [] }
    }
  } catch {
    // JSON inválido ou armazenamento indisponível: começa do zero.
  }
  return { ingredients: [], steps: [] }
}

/**
 * Ingredientes separados e passos feitos, salvos por receita no navegador:
 * recarregar a página no meio do preparo não perde as marcações.
 * Ingredientes são guardados pelo texto, para sobreviver a reordenações.
 */
export function useChecklist(slug: string) {
  const [saved, setSaved] = useState<Saved>(() => load(slug))

  useEffect(() => {
    try {
      if (saved.ingredients.length === 0 && saved.steps.length === 0) localStorage.removeItem(key(slug))
      else localStorage.setItem(key(slug), JSON.stringify(saved))
    } catch {
      // Modo privado: as marcações valem só nesta visita.
    }
  }, [slug, saved])

  const toggleIngredient = useCallback((text: string) => {
    setSaved((s) => ({
      ...s,
      ingredients: s.ingredients.includes(text) ? s.ingredients.filter((t) => t !== text) : [...s.ingredients, text],
    }))
  }, [])

  const toggleStep = useCallback((index: number) => {
    setSaved((s) => ({
      ...s,
      steps: s.steps.includes(index) ? s.steps.filter((i) => i !== index) : [...s.steps, index],
    }))
  }, [])

  const reset = useCallback(() => setSaved({ ingredients: [], steps: [] }), [])

  return {
    ingredients: new Set(saved.ingredients),
    steps: new Set(saved.steps),
    toggleIngredient,
    toggleStep,
    reset,
  }
}
