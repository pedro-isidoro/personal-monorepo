import { ptBR, type Dictionary } from '../i18n/pt-BR'

/** Ids das seções (âncoras do menu), na ordem da página. Caminho e rótulo de cada uma ficam nos dicionários. */
export const sectionIds = ['sobre', 'experiencia', 'stack', 'projetos', 'formacao', 'alem-do-codigo', 'contato'] as const

export type SectionId = (typeof sectionIds)[number]

export function getSections(t: Dictionary) {
  return sectionIds.map((id) => ({ id, ...t.sections[id] }))
}

/** Seções em pt-BR (o idioma padrão). */
export const sections = getSections(ptBR)

export function sectionPath(id: SectionId, t: Dictionary = ptBR): string {
  return t.sections[id].path
}
