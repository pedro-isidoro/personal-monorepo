/**
 * Filtro de privacidade, aplicado antes de qualquer gravação (o repositório é público):
 * - só os campos de cada lista abaixo podem ser gravados (assertAllowedKeys);
 * - enums desconhecidos ficam de fora, em vez de virar texto solto no site;
 * - textos passam por limpeza; nomes com e-mail, telefone, link ou termos sensíveis
 *   (HOBBIES_HIDE_TERMS, um secret do GitHub, nunca escrito no repositório) não são publicados.
 */

export const ALLOWED_KEYS = {
  diary: ['guid', 'slug', 'title', 'year', 'watched', 'rating', 'rewatch', 'liked', 'tmdbId', 'poster', 'review', 'spoilers', 'link'],
  book: ['id', 'sourceId', 'title', 'author', 'series', 'volume', 'publisher', 'pages', 'genres', 'rating', 'cover', 'formats'],
  bookFormat: ['format', 'status', 'finishedMonth', 'finishedYear'],
  piece: ['id', 'sourceId', 'name', 'category', 'color', 'secondaryColor', 'styles', 'occasions', 'photo', 'framing'],
  perfume: ['id', 'sourceId', 'name', 'brand', 'family', 'concentration', 'photo', 'framing'],
  look: ['id', 'sourceId', 'name', 'style', 'occasion', 'rating', 'wears', 'perfume', 'pieces', 'hidden'],
  lookPerfume: ['name', 'brand'],
  framing: ['x', 'y', 'zoom', 'fit'],
  activity: ['id', 'kind', 'date', 'title', 'ref'],
} as const

export type AllowedShape = keyof typeof ALLOWED_KEYS

export class PrivacyError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'PrivacyError'
  }
}

/** Falha se o objeto tiver um campo fora da lista: nada é gravado nesse caso. */
export function assertAllowedKeys(shape: AllowedShape, value: object): void {
  const allowed: readonly string[] = ALLOWED_KEYS[shape]
  const extra = Object.keys(value).filter((key) => !allowed.includes(key))
  if (extra.length > 0) throw new PrivacyError(`campo não permitido em ${shape}: ${extra.join(', ')}`)
}

export const ENUMS = {
  category: ['Top', 'Bottom', 'OnePiece', 'Outerwear', 'Footwear', 'Accessory'],
  style: ['Casual', 'SmartCasual', 'Streetwear', 'OldMoney', 'Minimalist', 'Contemporary', 'SportyCasual'],
  occasion: ['Everyday', 'Work', 'Formal', 'Party', 'Beach', 'Workout'],
  color: ['Black', 'White', 'Gray', 'Beige', 'Brown', 'Navy', 'Blue', 'Green', 'Red', 'Pink', 'Yellow', 'Orange', 'Purple', 'Patterned'],
  lookRating: ['Like', 'Dislike'],
  family: ['Citrus', 'Floral', 'Woody', 'Amber', 'Aromatic', 'Chypre', 'Fresh', 'Gourmand'],
  concentration: ['Parfum', 'EauDeParfum', 'EauDeToilette', 'EauDeCologne', 'BodySplash'],
  bookFormat: ['Kindle', 'Physical', 'AudioBook', 'EBook', 'Web'],
  bookStatus: ['Read', 'Reading', 'WantToRead', 'ToRead', 'Paused', 'Dropped'],
  genre: [
    'Fantasy', 'ScienceFiction', 'Romance', 'Mystery', 'Thriller', 'Horror', 'Drama', 'Comedy', 'Action',
    'Adventure', 'SliceOfLife', 'Historical', 'Biography', 'SelfHelp', 'Philosophy', 'Classic', 'Nonfiction', 'Poetry',
  ],
} as const

export type EnumName = keyof typeof ENUMS
export type EnumValue<K extends EnumName> = (typeof ENUMS)[K][number]

export function isEnum<K extends EnumName>(name: K, value: unknown): value is EnumValue<K> {
  return typeof value === 'string' && (ENUMS[name] as readonly string[]).includes(value)
}

/** Só os valores conhecidos, sem repetição, na ordem recebida. */
export function enumList<K extends EnumName>(name: K, values: unknown): EnumValue<K>[] {
  if (!Array.isArray(values)) return []
  return [...new Set(values.filter((value): value is EnumValue<K> => isEnum(name, value)))]
}

/** Texto limpo: sem caracteres de controle, espaços repetidos ou excesso de tamanho. */
export function cleanText(value: unknown, maxLength = 200): string | undefined {
  if (typeof value !== 'string') return undefined
  const text = value
    // oxlint-disable-next-line no-control-regex -- tirar caracteres de controle e invisíveis é o objetivo aqui
    .replace(/[\u0000-\u0008\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim()
  if (!text) return undefined
  return text.length > maxLength ? `${text.slice(0, maxLength - 1).trimEnd()}…` : text
}

const EMAIL = /[^\s@]+@[^\s@]+\.[^\s@]+/
const URL_LIKE = /\bhttps?:\/\/|\bwww\.[a-z0-9-]+\./i
const PHONE = /(?:\+?\d[\s().-]?){8,}/

/** Termos sensíveis vindos do ambiente (separados por vírgula), em minúsculas e sem acento. */
export function hideTermsFromEnv(raw: string | undefined): string[] {
  return (raw ?? '')
    .split(',')
    .map((term) => fold(term))
    .filter(Boolean)
}

function fold(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
}

/** True quando o nome não deve ir para o site público. */
export function isPrivateName(name: string, hideTerms: readonly string[]): boolean {
  if (EMAIL.test(name) || URL_LIKE.test(name) || PHONE.test(name)) return true
  const folded = fold(name)
  return hideTerms.some((term) => folded.includes(term))
}
