import { useMessages } from '@personal/shared/hooks/use-locale'
import type { Dictionaries } from '@personal/shared/lib/i18n'
import { hobbies } from '../data/hobbies'
import type { Hobby, HobbyId } from '../data/types'
import { en } from './en'
import { ptBR, type Dictionary } from './pt-BR'
import { ptPT } from './pt-PT'

export type { Dictionary }

export const dictionaries: Dictionaries<Dictionary> = { 'pt-BR': ptBR, 'pt-PT': ptPT, en }

/** Textos do app no idioma escolhido no seletor. */
export function useT(): Dictionary {
  return useMessages(dictionaries)
}

export type LocalizedHobby = Hobby & Dictionary['hobbies'][HobbyId]

/** Hobby com os textos (título, frase, abertura, alt da foto) no idioma de `t`. */
export function localizeHobby(hobby: Hobby, t: Dictionary): LocalizedHobby {
  return { ...hobby, ...t.hobbies[hobby.id] }
}

/** Os hobbies, na ordem do site, e um índice por id, já no idioma atual. */
export function useHobbies() {
  const t = useT()
  const list = hobbies.map((h) => localizeHobby(h, t))
  const byId = Object.fromEntries(list.map((h) => [h.id, h])) as Record<HobbyId, LocalizedHobby>
  return { hobbies: list, hobbyById: byId }
}
