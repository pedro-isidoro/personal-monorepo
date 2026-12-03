export const sections = [
  { id: 'sobre', path: 'apps/sobre', nav: 'sobre' },
  { id: 'experiencia', path: 'apps/experiencia', nav: 'experiência' },
  { id: 'stack', path: 'packages/stack', nav: 'stack' },
  { id: 'projetos', path: 'apps/projetos', nav: 'projetos' },
  { id: 'formacao', path: 'packages/formacao', nav: 'formação' },
  { id: 'alem-do-codigo', path: 'apps/alem-do-codigo', nav: 'além do código' },
  { id: 'contato', path: 'contato/', nav: 'contato' },
] as const

export type SectionId = (typeof sections)[number]['id']

export function sectionPath(id: SectionId): string {
  return sections.find((s) => s.id === id)!.path
}
