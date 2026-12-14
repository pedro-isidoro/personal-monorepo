import { ptBR, type Dictionary } from '../i18n/pt-BR'

export interface EducationItem {
  institution: string
  course: string
  start: { label: string; iso: string }
  end: { label: string; iso: string }
}

/** Instituições e datas; o nome do curso fica nos dicionários (education.courses). */
const items = [
  { id: 'anhembi', institution: 'Universidade Anhembi Morumbi', start: '2022-02', end: '2025-12' },
  { id: 'devquest', institution: 'DevQuest — Dev em Dobro', start: '2022-12', end: '2024-10' },
] as const

export function getEducation(t: Dictionary): EducationItem[] {
  return items.map((item) => ({
    institution: item.institution,
    course: t.education.courses[item.id],
    start: { label: t.date.month(item.start), iso: item.start },
    end: { label: t.date.month(item.end), iso: item.end },
  }))
}

/** Formação em pt-BR (o idioma padrão). */
export const education = getEducation(ptBR)
