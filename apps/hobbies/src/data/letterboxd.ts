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

/** Quantas entradas do diário o site mostra (o arquivo guarda todo o histórico). */
export const DIARY_LIMIT = 50

/**
 * Diário recente, do RSS público do Letterboxd. A sincronização (yarn sync, ou o workflow
 * sync-hobbies) acumula todo o histórico por GUID em letterboxd-diary.json e baixa os pôsteres
 * para public/images/films/; o site mostra as entradas mais recentes.
 */
export const diaryHistory = diaryData as DiaryEntry[]
export const diary = diaryHistory.slice(0, DIARY_LIMIT)
