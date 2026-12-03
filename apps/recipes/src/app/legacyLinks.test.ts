import { afterEach, describe, expect, it } from 'vitest'
import { redirectLegacyLinks } from './legacyLinks'
import { routes } from './routes'

describe('routes', () => {
  it('monta os caminhos de categoria e de receita', () => {
    expect(routes.category('bolos')).toBe('/bolos')
    expect(routes.recipe('pao-brioche')).toBe('/receitas/pao-brioche')
    expect(routes.recipe('pao-brioche', 'paes')).toBe('/paes/receitas/pao-brioche')
  })
})

describe('redirectLegacyLinks', () => {
  afterEach(() => window.history.replaceState(null, '', '/'))

  const visit = (url: string) => {
    window.history.replaceState(null, '', url)
    const before = window.history.length
    redirectLegacyLinks()
    expect(window.history.length).toBe(before)
    return `${window.location.pathname}${window.location.search}${window.location.hash}`
  }

  it('?categoria=bolos vira /bolos', () => {
    expect(visit('/?categoria=bolos')).toBe('/bolos')
  })

  it('categoria inválida volta para o início, mantendo a âncora', () => {
    expect(visit('/?categoria=xyz#sobre')).toBe('/#sobre')
  })

  it('#receita/<slug> abre a receita, dentro da categoria quando ela vem junto', () => {
    expect(visit('/#receita/pao-brioche')).toBe('/receitas/pao-brioche')
    expect(visit('/?categoria=paes#receita/pao-brioche')).toBe('/paes/receitas/pao-brioche')
  })

  it('receita desconhecida e âncoras comuns ficam como estão', () => {
    expect(visit('/#receita/nao-existe')).toBe('/#receita/nao-existe')
    expect(visit('/#sobre')).toBe('/#sobre')
  })
})
