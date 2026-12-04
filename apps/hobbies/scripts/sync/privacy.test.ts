// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { feedImageUrl, letterboxdPosterUrl } from './images.ts'
import { assertAllowedKeys, cleanText, enumList, hideTermsFromEnv, isPrivateName, PrivacyError } from './privacy.ts'

describe('filtro de privacidade', () => {
  it('recusa qualquer campo fora da lista permitida', () => {
    expect(() => assertAllowedKeys('look', { id: 'a', name: 'b', pieces: [], wears: 1 })).not.toThrow()
    expect(() => assertAllowedKeys('look', { id: 'a', name: 'b', notes: 'x' })).toThrow(PrivacyError)
    expect(() => assertAllowedKeys('book', { id: 'a', title: 'b', genres: [], formats: [], readings: [] })).toThrow('readings')
  })

  it('nomes com e-mail, telefone, link ou termo sensível não são publicados', () => {
    const terms = hideTermsFromEnv(' Culto , Amigo X ,')
    expect(terms).toEqual(['culto', 'amigo x'])
    expect(isPrivateName('Look do culto', terms)).toBe(true)
    expect(isPrivateName('Aniversário do AMIGO X', terms)).toBe(true)
    expect(isPrivateName('Boné contato@exemplo.com', [])).toBe(true)
    expect(isPrivateName('Camisa (11) 98765-4321', [])).toBe(true)
    expect(isPrivateName('Peça www.loja.com', [])).toBe(true)
    expect(isPrivateName('Look de Sexta 2026', terms)).toBe(false)
  })

  it('limpa textos: controle, espaços e tamanho', () => {
    expect(cleanText('  Camisa\u0007  de   linho\u200b ')).toBe('Camisa de linho')
    expect(cleanText('   ')).toBeUndefined()
    expect(cleanText(42)).toBeUndefined()
    expect(cleanText('a'.repeat(300), 10)).toBe(`${'a'.repeat(9)}…`)
  })

  it('enums desconhecidos ficam de fora', () => {
    expect(enumList('style', ['Casual', 'Inventado', 'Casual', 3])).toEqual(['Casual'])
  })
})

describe('endereços das fotos', () => {
  it('só caminhos do próprio feed, na mesma API', () => {
    const base = 'https://api.test'
    expect(feedImageUrl(base, '/api/v1/feed/hobbies/images/pieces/1')).toBe('https://api.test/api/v1/feed/hobbies/images/pieces/1')
    expect(feedImageUrl(base, 'https://outro.test/api/v1/feed/hobbies/images/pieces/1')).toBeNull()
    expect(feedImageUrl(base, '//outro.test/api/v1/feed/hobbies/images/pieces/1')).toBeNull()
    expect(feedImageUrl(base, '/api/v1/feed/hobbies/images/../../outfits')).toBeNull()
    expect(feedImageUrl(base, '/api/v1/outfits')).toBeNull()
  })

  it('pôsteres só do CDN do Letterboxd, em https', () => {
    expect(letterboxdPosterUrl('https://a.ltrbxd.com/x.jpg')).toBe('https://a.ltrbxd.com/x.jpg')
    expect(letterboxdPosterUrl('http://a.ltrbxd.com/x.jpg')).toBeNull()
    expect(letterboxdPosterUrl('https://example.com/x.jpg')).toBeNull()
    expect(letterboxdPosterUrl(undefined)).toBeNull()
  })
})
