import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useChecklist } from './useChecklist'

describe('useChecklist', () => {
  it('marca e desmarca ingredientes e passos, salvando por receita', () => {
    const { result } = renderHook(() => useChecklist('pao-brioche'))

    act(() => result.current.toggleIngredient('500 g de farinha'))
    act(() => result.current.toggleStep(2))
    expect(result.current.ingredients.has('500 g de farinha')).toBe(true)
    expect(result.current.steps.has(2)).toBe(true)
    expect(JSON.parse(localStorage.getItem('receita:pao-brioche')!)).toEqual({ ingredients: ['500 g de farinha'], steps: [2] })

    act(() => result.current.toggleStep(2))
    expect(result.current.steps.has(2)).toBe(false)
  })

  it('recarregar a página mantém as marcações', () => {
    localStorage.setItem('receita:bolo', JSON.stringify({ ingredients: ['3 ovos'], steps: [0, 1] }))
    const { result } = renderHook(() => useChecklist('bolo'))
    expect(result.current.ingredients.has('3 ovos')).toBe(true)
    expect([...result.current.steps]).toEqual([0, 1])
  })

  it('recomeçar limpa tudo e remove a chave salva', () => {
    localStorage.setItem('receita:bolo', JSON.stringify({ ingredients: ['3 ovos'], steps: [0] }))
    const { result } = renderHook(() => useChecklist('bolo'))
    act(() => result.current.reset())
    expect(result.current.ingredients.size).toBe(0)
    expect(localStorage.getItem('receita:bolo')).toBeNull()
  })

  it('JSON inválido no armazenamento começa do zero', () => {
    localStorage.setItem('receita:bolo', '{quebrado')
    const { result } = renderHook(() => useChecklist('bolo'))
    expect(result.current.ingredients.size).toBe(0)
    expect(result.current.steps.size).toBe(0)
  })
})
