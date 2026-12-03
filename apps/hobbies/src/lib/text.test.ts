import { describe, expect, it } from 'vitest'
import { matchesQuery, normalize, plural } from './text'

describe('normalize', () => {
  it('tira acentos e deixa em minúsculas', () => {
    expect(normalize('Ação e Ficção')).toBe('acao e ficcao')
  })
})

describe('matchesQuery', () => {
  it('busca vazia ou só com espaços casa com tudo', () => {
    expect(matchesQuery('   ', 'Duna')).toBe(true)
  })

  it('ignora acentos e maiúsculas e procura em qualquer campo', () => {
    expect(matchesQuery('ACAO', 'Filme de ação')).toBe(true)
    expect(matchesQuery('lewis', 'A Abolição do Homem', 'C. S. Lewis')).toBe(true)
  })

  it('pula campos ausentes e devolve false sem nenhum acerto', () => {
    expect(matchesQuery('nolan', 'Interestelar', undefined)).toBe(false)
  })
})

describe('plural', () => {
  it('usa o singular só para 1 e formata o número em pt-BR', () => {
    expect(plural(1, 'livro', 'livros')).toBe('1 livro')
    expect(plural(0, 'livro', 'livros')).toBe('0 livros')
    expect(plural(1234, 'filme', 'filmes')).toBe('1.234 filmes')
  })
})
