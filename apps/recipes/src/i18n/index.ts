import { useMessages } from '@personal/shared/hooks/use-locale'
import type { Dictionaries } from '@personal/shared/lib/i18n'
import { en } from './en'
import { ptBR, type Dictionary } from './pt-BR'
import { ptPT } from './pt-PT'

export type { Dictionary }

export const dictionaries: Dictionaries<Dictionary> = { 'pt-BR': ptBR, 'pt-PT': ptPT, en }

/** Textos do app no idioma escolhido no seletor. */
export function useT(): Dictionary {
  return useMessages(dictionaries)
}
