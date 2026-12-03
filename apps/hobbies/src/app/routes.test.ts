import { afterEach, describe, expect, it } from 'vitest'
import { redirectLegacyLinks } from './legacyLinks'
import { isPanelId, routes } from './routes'

describe('routes', () => {
  it('monta o caminho da gaveta, com ou sem filtro', () => {
    expect(routes.panel('cinema')).toBe('/cinema')
    expect(routes.panel('leitura', 'lidos')).toBe('/leitura/lidos')
  })

  it('isPanelId só aceita as gavetas existentes', () => {
    expect(isPanelId('moda')).toBe(true)
    expect(isPanelId('receitas')).toBe(true)
    expect(isPanelId('conteudo')).toBe(false)
    expect(isPanelId(undefined)).toBe(false)
  })
})

describe('redirectLegacyLinks', () => {
  afterEach(() => window.history.replaceState(null, '', '/'))

  const visit = (url: string) => {
    window.history.replaceState(null, '', url)
    const before = window.history.length
    redirectLegacyLinks()
    expect(window.history.length).toBe(before)
    return `${window.location.pathname}${window.location.hash}`
  }

  it('troca o link antigo /#cinema por /cinema sem criar entrada no histórico', () => {
    expect(visit('/#cinema')).toBe('/cinema')
  })

  it('mantém âncoras que não são gavetas', () => {
    expect(visit('/#conteudo')).toBe('/#conteudo')
  })

  it('só age na página inicial', () => {
    expect(visit('/leitura#cinema')).toBe('/leitura#cinema')
  })
})
