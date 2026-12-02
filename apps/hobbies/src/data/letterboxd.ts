import diaryData from './letterboxd-diary.json'
import type { DiaryEntry, FavoriteFilm } from './types'

/**
 * Perfil no Letterboxd. Os números são os do perfil em 02/12/2026;
 * atualize-os à mão quando quiser.
 */
export const letterboxd = {
  user: 'pedro_isidoro',
  url: 'https://letterboxd.com/pedro_isidoro/',
  bio: 'Amante da 7ª arte',
  updatedAt: '2026-12-02',
  stats: [
    { value: 1499, label: 'filmes assistidos' },
    { value: 244, label: 'neste ano' },
    { value: 934, label: 'registros no diário' },
    { value: 232, label: 'na watchlist' },
  ],
  lists: [
    { title: 'Genosha', count: 15, url: 'https://letterboxd.com/pedro_isidoro/list/genosha/' },
    { title: 'Spider-Man', count: 11, url: 'https://letterboxd.com/pedro_isidoro/list/spider-man/' },
  ],
}

/** Os quatro favoritos do perfil (pôsteres recortados do próprio perfil). */
export const favoriteFilms: FavoriteFilm[] = [
  { title: 'Shrek 2', year: 2004, poster: '/images/films/fav-shrek-2.webp' },
  { title: 'Piratas do Caribe: A Maldição do Pérola Negra', year: 2003, poster: '/images/films/fav-piratas-do-caribe.webp' },
  { title: 'Harry Potter e o Prisioneiro de Azkaban', year: 2004, poster: '/images/films/fav-harry-potter-azkaban.webp' },
  { title: 'Pânico', year: 1996, poster: '/images/films/fav-panico.webp' },
]

/**
 * Diário recente, exportado do RSS público do Letterboxd (últimas 50 entradas).
 * Para atualizar, gere de novo letterboxd-diary.json a partir de
 * https://letterboxd.com/pedro_isidoro/rss/ e salve os pôsteres em public/images/films/.
 */
export const diary = diaryData as DiaryEntry[]
