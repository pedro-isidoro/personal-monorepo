import type { CSSProperties } from 'react'
import wardrobeData from '../data/wardrobe.json'
import { LOOK_LIMIT } from '../data/looks'
import type { Framing, Look, Piece, PieceCategory, Wardrobe } from '../data/types'
import { ptBR, type Dictionary } from '../i18n/pt-BR'

/** Dados exportados do BYOS (Build Your Own Style). */
const wardrobe = wardrobeData as Wardrobe

export const pieceById = new Map<string, Piece>(wardrobe.pieces.map((p) => [p.id, p]))

/**
 * Looks visíveis no site: os LOOK_LIMIT usados mais recentemente (o wardrobe.json vem do último uso para o mais
 * antigo). Os marcados com hidden e os que nunca foram usados ficam de fora.
 */
export const looks: Look[] = wardrobe.looks.filter((l) => !l.hidden && l.wears > 0).slice(0, LOOK_LIMIT)
export const accessories: Piece[] = wardrobe.pieces.filter((p) => p.category === 'Accessory')
export const perfumes = wardrobe.perfumes

/* Rótulos: os mesmos do BYOS. Os de cada idioma ficam nos dicionários (fashion.*); aqui, os do pt-BR. */
export const categoryLabel = ptBR.fashion.categories
export const styleLabel = ptBR.fashion.styles
export const occasionLabel = ptBR.fashion.occasions

type FashionLabels = Dictionary['fashion']

export function colorLabel(piece: Piece, labels: FashionLabels = ptBR.fashion) {
  const main = labels.colors[piece.color] ?? piece.color
  const second = piece.secondaryColor ? labels.colors[piece.secondaryColor] ?? piece.secondaryColor : null
  return second ? labels.colorPair(main, second) : main
}

export const familyLabel = (f?: string, labels: FashionLabels = ptBR.fashion) => (f ? labels.families[f] ?? f : null)
export const concentrationLabel = (c?: string, labels: FashionLabels = ptBR.fashion) => (c ? labels.concentrations[c] ?? c : null)

/** Ordem de leitura de um look: de cima para baixo, acessórios por último. */
const categoryOrder: PieceCategory[] = ['Outerwear', 'Top', 'OnePiece', 'Bottom', 'Footwear', 'Accessory']

export function lookPieces(look: Look): Piece[] {
  return look.pieces
    .map((id) => pieceById.get(id))
    .filter((p): p is Piece => p !== undefined)
    .sort((a, b) => categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category))
}

/** Mesmo cálculo do BYOS (lib/framing.ts). */
export function framingStyle(framing: Framing | undefined): CSSProperties | undefined {
  if (!framing) return undefined
  if ('fit' in framing) return { objectFit: 'contain' }
  const point = `${framing.x}% ${framing.y}%`
  return { objectPosition: point, transformOrigin: point, transform: `scale(${framing.zoom})` }
}
