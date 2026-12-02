/**
 * Tipos dos dados do site. Cada hobby lê de um arquivo próprio em src/data,
 * para que atualizar conteúdo não exija mexer nos componentes.
 */

export type HobbyId = 'academia' | 'cinema' | 'leitura' | 'musica' | 'moda'
export type PanelId = HobbyId | 'receitas'

export interface Hobby {
  id: HobbyId
  number: string
  title: string
  /** Frase curta usada no bloco do grid. */
  tagline: string
  /** Texto de abertura da gaveta de detalhes. */
  intro: string[]
  image?: { src: string; alt: string }
}

/* ---------- Cinema (lista local, sem API em tempo de execução) ---------- */

export type ScreenKind = 'filme' | 'animacao' | 'serie'

export interface ScreenItem {
  /** "movie-<id TMDB>" ou "tv-<id TMDB>". */
  id: string
  kind: ScreenKind
  title: string
  year: number
  /** Identificador no TMDB, usado só para o link "Ver no TMDB". */
  tmdbId: number
  /** Posição na lista original. */
  listOrder: number
  /** Opcionais: preencha só com o que for confirmado. */
  director?: string
  genres?: string[]
  /** Impressão pessoal. Sem texto, o site mostra "sem impressão registrada". */
  note?: string
}

/* ---------- Cinema: Letterboxd ---------- */

export interface DiaryEntry {
  /** Slug do filme no Letterboxd (também nomeia o pôster local). */
  slug: string
  title: string
  year: number
  /** Data em que assisti (AAAA-MM-DD). */
  watched: string
  /** Nota de 0,5 a 5. */
  rating?: number
  rewatch: boolean
  liked: boolean
  tmdbId?: number
  poster?: string
  /** Parágrafos da resenha, exatamente como escritos no Letterboxd. */
  review?: string[]
  spoilers?: boolean
  link: string
}

export interface FavoriteFilm {
  title: string
  year: number
  poster: string
}

/* ---------- Leitura (exportado do BYOL, só livros) ---------- */

export type BookFormat = 'Kindle' | 'Physical' | 'AudioBook' | 'EBook' | 'Web'
export type BookStatus = 'Read' | 'Reading' | 'WantToRead' | 'ToRead' | 'Paused' | 'Dropped'
export type BookGenre =
  | 'Fantasy'
  | 'ScienceFiction'
  | 'Romance'
  | 'Mystery'
  | 'Thriller'
  | 'Horror'
  | 'Drama'
  | 'Comedy'
  | 'Action'
  | 'Adventure'
  | 'SliceOfLife'
  | 'Historical'
  | 'Biography'
  | 'SelfHelp'
  | 'Philosophy'
  | 'Classic'
  | 'Nonfiction'
  | 'Poetry'

export interface BookReading {
  format: BookFormat
  status: BookStatus
  finishedMonth: number | null
  finishedYear: number | null
}

export interface Book {
  id: string
  title: string
  author?: string
  series?: string
  volume?: number
  publisher?: string
  pages?: number
  genres: BookGenre[]
  /** Nota pessoal de 0,5 a 5, vinda do BYOL. */
  rating?: number
  cover?: string
  formats: BookReading[]
}

/* ---------- Música ---------- */

export interface Track {
  title: string
  /** Caminho em public/, ex.: "/audio/minha-faixa.mp3". */
  src: string
  description?: string
  /** Ex.: "Baixo e voz", "Mixagem". */
  role?: string
}

/* ---------- Moda (exportado do BYOS) ---------- */

export type PieceCategory = 'Top' | 'Bottom' | 'OnePiece' | 'Outerwear' | 'Footwear' | 'Accessory'
export type StyleTag = 'Casual' | 'SmartCasual' | 'Streetwear' | 'OldMoney' | 'Minimalist' | 'Contemporary' | 'SportyCasual'
export type Occasion = 'Everyday' | 'Work' | 'Formal' | 'Party' | 'Beach' | 'Workout'

/** Enquadramento da foto, igual ao do BYOS: "contain" ou ponto focal + zoom. */
export type Framing = { fit: 'contain' } | { x: number; y: number; zoom: number }

export interface Piece {
  id: string
  name: string
  category: PieceCategory
  color: string
  secondaryColor?: string
  styles: StyleTag[]
  occasions: Occasion[]
  photo?: string
  framing?: Framing
}

export interface Look {
  id: string
  name: string
  style?: StyleTag
  occasion?: Occasion
  rating?: 'Like' | 'Dislike'
  /** Quantas vezes usei (diário do BYOS). */
  wears: number
  perfume?: { name: string; brand: string }
  /** ids de Piece. */
  pieces: string[]
  /** true: fica fora do site (nome pessoal demais). Troque para false para mostrar. */
  hidden?: boolean
}

export interface Perfume {
  id: string
  name: string
  brand: string
  family?: string
  concentration?: string
  photo?: string
  framing?: Framing
}

export interface Wardrobe {
  looks: Look[]
  pieces: Piece[]
  perfumes: Perfume[]
}
