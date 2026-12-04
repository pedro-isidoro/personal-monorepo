import { LOOK_LIMIT } from '../../src/data/looks.ts'
import type { ActivityItem, Framing, Look, Perfume, Piece, Wardrobe } from '../../src/data/types.ts'
import { feedImage, int, list, parseFeed, planImage, type FeedImageRef, type ImageContext, type ImageJob, type Json } from './feed.ts'
import { assignIds, byCodepoint, guardShrink, isoDay, naturalKey, slugify } from './merge.ts'
import { assertAllowedKeys, cleanText, enumList, isEnum, isPrivateName } from './privacy.ts'

/** Feed do BYOS (GET /api/v1/feed/hobbies) → wardrobe.json, na mesma forma da exportação manual. */

export const BYOS_LABEL = 'BYOS'

export interface WardrobeOptions extends ImageContext {
  hideTerms: readonly string[]
  /** Última atualização do BYOS no site: só o que foi criado depois vira novidade. */
  since?: string
  /** Ids (do BYOS) dos looks deixados fora do site de propósito (sync-cache.json). */
  excludedLooks?: readonly string[]
}

export interface WardrobeBuild {
  wardrobe: Wardrobe
  images: ImageJob[]
  activity: ActivityItem[]
  /** Nomes publicados antes que saem do site. */
  removed: string[]
  /** Itens do feed que não foram publicados (nome privado, excluído, dados incompletos, além do limite de looks). */
  skipped: number
  /** Looks que a primeira sincronização deixou de fora (existiam, mas não estavam no site). */
  newlyExcluded: string[]
}

/** Enquadramento como no BYOS: "contain", ou ponto focal + zoom (o padrão 50/50/1 fica de fora). */
export function toFraming(image: FeedImageRef | undefined): Framing | undefined {
  const framing = image?.framing
  if (!framing) return undefined
  if (framing.fit === 'Contain') return { fit: 'contain' }
  if (framing.x === 50 && framing.y === 50 && framing.zoom === 1) return undefined
  return { x: Math.round(framing.x * 10) / 10, y: Math.round(framing.y * 10) / 10, zoom: Math.round(framing.zoom * 100) / 100 }
}

const createdAfter = (createdAt: unknown, since: string | undefined) => typeof createdAt === 'string' && (!since || createdAt > since)

const isDay = (value: unknown): value is string => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)

/** Ordem do feed do BYOS: último uso primeiro; empate, o look mais novo; depois o id. */
const byRecentUse = (a: Json, b: Json) =>
  byCodepoint(String(b.lastWornOn), String(a.lastWornOn)) ||
  byCodepoint(String(b.createdAt), String(a.createdAt)) ||
  byCodepoint(String(a.id), String(b.id))

export function parseByosFeed(body: string): Json {
  return parseFeed(body, 'byos', BYOS_LABEL)
}

export function buildWardrobe(feed: Json, current: Wardrobe, options: WardrobeOptions): WardrobeBuild {
  const images: ImageJob[] = []
  const activity: ActivityItem[] = []
  const excluded = new Set(options.excludedLooks ?? [])
  const newlyExcluded: string[] = []
  let skipped = 0

  /* ---------- Peças candidatas (as publicadas saem dos looks publicados e dos acessórios) ---------- */
  const candidates = list(feed, 'pieces', BYOS_LABEL).filter((piece) => {
    const ok = !!cleanText(piece.name) && isEnum('category', piece.category) && isEnum('color', piece.color) && !isPrivateName(String(piece.name), options.hideTerms)
    if (!ok) skipped++
    return ok
  })
  const pieceIds = assignIds(
    current.pieces,
    candidates.map((piece) => ({ sourceId: String(piece.id), key: naturalKey(String(piece.name)), slug: slugify(String(piece.name)) })),
    (piece) => naturalKey(piece.name),
  )
  const siteIdOfPiece = new Map([...pieceIds.bySource].map(([sourceId, { id }]) => [sourceId, id]))

  /* ---------- Looks: iguais (mesmo nome e mesmas peças) viram um só, somando os usos ---------- */
  // `lead` é o look do grupo usado mais recentemente: é ele que define a posição do grupo na lista.
  type Group = { first: Json; lead: Json; name: string; pieces: string[]; wears: number; members: string[] }
  const groups = new Map<string, Group>()
  const feedLooks = list(feed, 'looks', BYOS_LABEL)
    .filter((look) => {
      // Nome privado: o look não é gravado (nem como oculto: o repositório é público). Excluído antes: continua fora.
      // Sem data de último uso: o look não está no diário, e o site só mostra looks usados.
      const ok =
        !!cleanText(look.name) &&
        typeof look.createdAt === 'string' &&
        isDay(look.lastWornOn) &&
        !isPrivateName(String(look.name), options.hideTerms) &&
        !excluded.has(String(look.id))
      if (!ok) skipped++
      return ok
    })
    .sort((a, b) => byCodepoint(String(a.createdAt), String(b.createdAt)) || byCodepoint(String(a.id), String(b.id)))
  for (const look of feedLooks) {
    const name = cleanText(look.name)!
    const ids = Array.isArray(look.pieceIds) ? look.pieceIds : []
    const sitePieces = [...new Set(ids.map((id) => siteIdOfPiece.get(String(id))).filter((id): id is string => !!id))].sort(byCodepoint)
    const key = `${name}\u0000${sitePieces.join(',')}`
    const group = groups.get(key)
    if (group) {
      group.wears += int(look.wearCount) ?? 0
      group.members.push(String(look.id))
      if (byRecentUse(look, group.lead) < 0) group.lead = look
    } else {
      groups.set(key, { first: look, lead: look, name, pieces: sitePieces, wears: int(look.wearCount) ?? 0, members: [String(look.id)] })
    }
  }
  const lookKey = (name: string, lookPieces: string[]) => `${naturalKey(name)}|${[...lookPieces].sort(byCodepoint).join(',')}`
  const lookIds = assignIds(
    current.looks,
    [...groups.values()].map((group) => ({ sourceId: String(group.first.id), key: lookKey(group.name, group.pieces), slug: slugify(group.name) })),
    (look) => lookKey(look.name, look.pieces),
  )
  // Primeira sincronização depois da exportação manual: um look que já existia e não está no site foi
  // deixado de fora de propósito. Ele entra na lista de exclusão (só o id do BYOS) e continua fora.
  const firstSync = current.looks.some((look) => !look.sourceId)
  const published = [...groups.values()].filter((group) => {
    const assigned = lookIds.bySource.get(String(group.first.id))!
    if (firstSync && !assigned.previous && !createdAfter(group.first.createdAt, options.since)) {
      // Todos os ids do grupo: um look repetido não volta sozinho na próxima vez.
      newlyExcluded.push(...group.members)
      skipped++
      return false
    }
    return true
  })
  // Só os LOOK_LIMIT usados mais recentemente, do último uso para o mais antigo (um look oculto não ocupa lugar).
  published.sort((a, b) => byRecentUse(a.lead, b.lead))
  let shown = 0
  const recent = published.filter((group) => {
    if (shown >= LOOK_LIMIT) {
      skipped++
      return false
    }
    if (!lookIds.bySource.get(String(group.first.id))!.previous?.hidden) shown++
    return true
  })
  const looks: Look[] = recent.map((group) => {
    const look = group.first
    const { id, previous } = lookIds.bySource.get(String(look.id))!
    const perfume = look.perfume as Json | undefined
    const perfumeName = cleanText(perfume?.name)
    const perfumeBrand = cleanText(perfume?.brand)
    // A curadoria manual vence: um look marcado como oculto continua oculto.
    const hidden = previous?.hidden || undefined
    if (!previous && !hidden && createdAfter(look.createdAt, options.since)) {
      activity.push({ id: `look-new:${id}`, kind: 'look-new', date: isoDay(String(look.createdAt)), title: group.name, ref: id })
    }
    return {
      id,
      sourceId: String(look.id),
      name: group.name,
      style: isEnum('style', look.style) ? look.style : undefined,
      occasion: isEnum('occasion', look.occasion) ? look.occasion : undefined,
      rating: isEnum('lookRating', look.rating) ? look.rating : undefined,
      wears: group.wears,
      perfume:
        perfumeName && perfumeBrand && !isPrivateName(`${perfumeName} ${perfumeBrand}`, options.hideTerms)
          ? { name: perfumeName, brand: perfumeBrand }
          : undefined,
      pieces: group.pieces,
      hidden,
    }
  })

  /* ---------- Peças publicadas: as dos looks publicados e os acessórios disponíveis ---------- */
  const inLooks = new Set(looks.flatMap((look) => look.pieces))
  const pieces: Piece[] = candidates
    .filter((piece) => inLooks.has(siteIdOfPiece.get(String(piece.id))!) || (piece.category === 'Accessory' && piece.isAvailable !== false))
    .map((piece) => {
      const { id, previous } = pieceIds.bySource.get(String(piece.id))!
      const image = feedImage(piece.image)
      const sitePath = `/images/wardrobe/${id}.webp`
      const hasPhoto = planImage(options, sitePath, image, images)
      if (!previous && createdAfter(piece.createdAt, options.since)) {
        activity.push({ id: `piece-new:${id}`, kind: 'piece-new', date: isoDay(String(piece.createdAt)), title: cleanText(piece.name)!, ref: id })
      }
      return {
        id,
        sourceId: String(piece.id),
        name: cleanText(piece.name)!,
        category: piece.category as Piece['category'],
        color: piece.color as string,
        secondaryColor: isEnum('color', piece.secondaryColor) ? piece.secondaryColor : undefined,
        styles: enumList('style', piece.styles),
        occasions: enumList('occasion', piece.occasions),
        photo: hasPhoto ? sitePath : undefined,
        framing: hasPhoto ? toFraming(image) : undefined,
      }
    })
  pieces.sort((a, b) => byCodepoint(a.name, b.name) || byCodepoint(a.id, b.id))

  /* ---------- Perfumes ---------- */
  const feedPerfumes = list(feed, 'perfumes', BYOS_LABEL).filter((perfume) => {
    const ok = !!cleanText(perfume.name) && !!cleanText(perfume.brand) && !isPrivateName(`${perfume.name} ${perfume.brand}`, options.hideTerms)
    if (!ok) skipped++
    return ok
  })
  const perfumeIds = assignIds(
    current.perfumes,
    feedPerfumes.map((perfume) => ({
      sourceId: String(perfume.id),
      key: naturalKey(String(perfume.brand), String(perfume.name)),
      slug: `perfume-${slugify(`${perfume.brand} ${perfume.name}`)}`,
    })),
    (perfume) => naturalKey(perfume.brand, perfume.name),
  )
  const perfumes: Perfume[] = feedPerfumes.map((perfume) => {
    const { id } = perfumeIds.bySource.get(String(perfume.id))!
    const image = feedImage(perfume.image)
    const sitePath = `/images/wardrobe/${id}.webp`
    const hasPhoto = planImage(options, sitePath, image, images)
    return {
      id,
      sourceId: String(perfume.id),
      name: cleanText(perfume.name)!,
      brand: cleanText(perfume.brand)!,
      family: isEnum('family', perfume.family) ? perfume.family : undefined,
      concentration: isEnum('concentration', perfume.concentration) ? perfume.concentration : undefined,
      photo: hasPhoto ? sitePath : undefined,
      framing: hasPhoto ? toFraming(image) : undefined,
    }
  })
  perfumes.sort((a, b) => byCodepoint(a.brand, b.brand) || byCodepoint(a.name, b.name) || byCodepoint(a.id, b.id))

  const kept = (items: { id: string }[]) => new Set(items.map((item) => item.id))
  const keptLooks = kept(looks)
  const keptPieces = kept(pieces)
  const keptPerfumes = kept(perfumes)
  const removedItems = [
    ...current.looks.filter((look) => !keptLooks.has(look.id)),
    ...current.pieces.filter((piece) => !keptPieces.has(piece.id)),
    ...current.perfumes.filter((perfume) => !keptPerfumes.has(perfume.id)),
  ]
  guardShrink(BYOS_LABEL, current.looks.length + current.pieces.length + current.perfumes.length, removedItems.length)

  const wardrobe: Wardrobe = { looks, pieces, perfumes }
  checkWardrobe(wardrobe)
  return { wardrobe, images, activity, removed: removedItems.map((item) => item.name), skipped, newlyExcluded: newlyExcluded.sort(byCodepoint) }
}

/** Última barreira antes da gravação: só campos permitidos. */
export function checkWardrobe(wardrobe: Wardrobe): void {
  for (const piece of wardrobe.pieces) {
    assertAllowedKeys('piece', piece)
    if (piece.framing) assertAllowedKeys('framing', piece.framing)
  }
  for (const perfume of wardrobe.perfumes) {
    assertAllowedKeys('perfume', perfume)
    if (perfume.framing) assertAllowedKeys('framing', perfume.framing)
  }
  for (const look of wardrobe.looks) {
    assertAllowedKeys('look', look)
    if (look.perfume) assertAllowedKeys('lookPerfume', look.perfume)
  }
}

/** Fotos que o wardrobe usa (as outras do mesmo diretório, de itens que saíram, são apagadas). */
export const wardrobePhotos = (wardrobe: Wardrobe) =>
  new Set([...wardrobe.pieces, ...wardrobe.perfumes].map((item) => item.photo).filter((photo): photo is string => !!photo))
