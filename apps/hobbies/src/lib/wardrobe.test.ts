import { describe, expect, it } from 'vitest'
import { LOOK_LIMIT } from '../data/looks'
import type { Look, Piece, Wardrobe } from '../data/types'
import wardrobeData from '../data/wardrobe.json'
import { categoryLabel, colorLabel, framingStyle, lookPieces, looks, occasionLabel, pieceById, styleLabel } from './wardrobe'

const piece = (extra: Partial<Piece>): Piece => ({
  id: 'p',
  name: 'Peça',
  category: 'Top',
  color: 'Black',
  styles: [],
  occasions: [],
  ...extra,
})

describe('colorLabel', () => {
  it('traduz a cor principal e a secundária', () => {
    expect(colorLabel(piece({ color: 'Navy' }))).toBe('Azul-marinho')
    expect(colorLabel(piece({ color: 'Black', secondaryColor: 'White' }))).toBe('Preto e branco')
  })

  it('mantém o nome original de uma cor sem tradução', () => {
    expect(colorLabel(piece({ color: 'Teal' }))).toBe('Teal')
  })
})

describe('framingStyle', () => {
  it('sem enquadramento não aplica estilo', () => {
    expect(framingStyle(undefined)).toBeUndefined()
  })

  it('fit contain mostra a foto inteira', () => {
    expect(framingStyle({ fit: 'contain' })).toEqual({ objectFit: 'contain' })
  })

  it('ponto e zoom viram object-position e scale', () => {
    expect(framingStyle({ x: 40, y: 20, zoom: 1.5 })).toEqual({
      objectPosition: '40% 20%',
      transformOrigin: '40% 20%',
      transform: 'scale(1.5)',
    })
  })
})

describe('lookPieces', () => {
  it('ordena de cima para baixo, com acessórios por último, e pula ids desconhecidos', () => {
    const real = [...pieceById.values()]
    const shoe = real.find((p) => p.category === 'Footwear')!
    const top = real.find((p) => p.category === 'Top')!
    const look: Look = { id: 'l', name: 'Teste', wears: 0, pieces: [shoe.id, 'nao-existe', top.id] }
    expect(lookPieces(look).map((p) => p.id)).toEqual([top.id, shoe.id])
  })
})

describe('dados exportados do BYOS', () => {
  it('não mostram looks ocultos', () => {
    expect(looks.length).toBeGreaterThan(0)
    expect(looks.some((l) => l.hidden)).toBe(false)
  })

  it(`mostram só os ${LOOK_LIMIT} usados mais recentemente, na ordem do wardrobe.json`, () => {
    const used = (wardrobeData as Wardrobe).looks.filter((l) => !l.hidden && l.wears > 0)
    expect(looks).toEqual(used.slice(0, LOOK_LIMIT))
    expect(looks.every((l) => l.wears > 0)).toBe(true)
  })

  it('todo look visível aponta só para peças que existem', () => {
    for (const look of looks) {
      for (const id of look.pieces) expect(pieceById.has(id), `${look.id} → ${id}`).toBe(true)
    }
  })

  it('categorias, estilos e ocasiões usados têm rótulo em pt-BR', () => {
    for (const p of pieceById.values()) {
      expect(categoryLabel[p.category], p.id).toBeDefined()
      for (const s of p.styles) expect(styleLabel[s], `${p.id}: ${s}`).toBeDefined()
      for (const o of p.occasions) expect(occasionLabel[o], `${p.id}: ${o}`).toBeDefined()
    }
  })
})
