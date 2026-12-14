import { ptBR, type Dictionary } from '../i18n/pt-BR'

/** O que não muda com o idioma. Título, foco, localização e o texto do Sobre ficam nos dicionários. */
const profileData = {
  name: 'Pedro Luis de Souza Isidoro',
  monogram: 'PI',
  handle: 'pedro-isidoro',
  headlineStack: ['JavaScript', 'TypeScript', 'React'],
  company: 'PrimeSet',
  since: '2024-11',
} as const

export function getProfile(t: Dictionary) {
  return {
    ...profileData,
    role: t.profile.role,
    focus: t.profile.focus,
    location: t.profile.location,
    since: { label: t.date.month(profileData.since), iso: profileData.since },
  }
}

export const getAbout = (t: Dictionary) => t.about

/** Perfil e Sobre em pt-BR (o idioma padrão). */
export const profile = getProfile(ptBR)
export const about = getAbout(ptBR)
