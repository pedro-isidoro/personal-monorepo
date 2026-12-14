import type { Hobby } from './types'

/**
 * Os cinco hobbies principais, na ordem em que aparecem.
 * Os textos de cada um (título, frase, abertura e alt da foto) ficam nos dicionários, em src/i18n.
 */
export const hobbies: Hobby[] = [
  { id: 'academia', number: '01', image: { src: '/images/hobbies/gym.webp' } },
  { id: 'cinema', number: '02', image: { src: '/images/hobbies/cinema.webp' } },
  { id: 'leitura', number: '03', image: { src: '/images/hobbies/library.webp' } },
  { id: 'musica', number: '04', image: { src: '/images/hobbies/bass.webp', position: '100% 35%' } },
  { id: 'moda', number: '05' },
]

export const hobbyById = Object.fromEntries(hobbies.map((h) => [h.id, h])) as Record<Hobby['id'], Hobby>
