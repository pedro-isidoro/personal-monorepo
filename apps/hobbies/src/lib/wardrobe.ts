import type { CSSProperties } from 'react'
import wardrobeData from '../data/wardrobe.json'
import { LOOK_LIMIT } from '../data/looks'
import type { Framing, Look, Occasion, Piece, PieceCategory, StyleTag, Wardrobe } from '../data/types'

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

/* Rótulos em pt-BR, os mesmos do BYOS. */

export const categoryLabel: Record<PieceCategory, string> = {
  Top: 'Parte de cima',
  Bottom: 'Parte de baixo',
  OnePiece: 'Peça única',
  Outerwear: 'Casaco e jaqueta',
  Footwear: 'Calçado',
  Accessory: 'Acessório',
}

export const styleLabel: Record<StyleTag, string> = {
  Casual: 'Casual',
  SmartCasual: 'Smart Casual',
  Streetwear: 'Streetwear',
  OldMoney: 'Old Money',
  Minimalist: 'Minimalista',
  Contemporary: 'Contemporâneo',
  SportyCasual: 'Esportivo Casual',
}

export const occasionLabel: Record<Occasion, string> = {
  Everyday: 'Dia a dia',
  Work: 'Trabalho',
  Formal: 'Evento formal',
  Party: 'Festa',
  Beach: 'Praia',
  Workout: 'Atividade física',
}

const colorLabels: Record<string, string> = {
  Black: 'Preto',
  White: 'Branco',
  Gray: 'Cinza',
  Beige: 'Bege',
  Brown: 'Marrom',
  Navy: 'Azul-marinho',
  Blue: 'Azul',
  Green: 'Verde',
  Red: 'Vermelho',
  Pink: 'Rosa',
  Yellow: 'Amarelo',
  Orange: 'Laranja',
  Purple: 'Roxo',
  Patterned: 'Estampado',
}

export function colorLabel(piece: Piece) {
  const main = colorLabels[piece.color] ?? piece.color
  const second = piece.secondaryColor ? colorLabels[piece.secondaryColor] ?? piece.secondaryColor : null
  return second ? `${main} e ${second.toLowerCase()}` : main
}

const familyLabels: Record<string, string> = {
  Citrus: 'Cítrico',
  Floral: 'Floral',
  Woody: 'Amadeirado',
  Amber: 'Oriental / Âmbar',
  Aromatic: 'Aromático / Fougère',
  Chypre: 'Chipre',
  Fresh: 'Aquático / Fresco',
  Gourmand: 'Gourmand',
}

const concentrationLabels: Record<string, string> = {
  Parfum: 'Parfum / Extrait',
  EauDeParfum: 'Eau de Parfum',
  EauDeToilette: 'Eau de Toilette',
  EauDeCologne: 'Eau de Cologne',
  BodySplash: 'Body Splash',
}

export const familyLabel = (f?: string) => (f ? familyLabels[f] ?? f : null)
export const concentrationLabel = (c?: string) => (c ? concentrationLabels[c] ?? c : null)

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
