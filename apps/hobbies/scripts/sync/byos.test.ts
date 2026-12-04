// @vitest-environment node
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { LOOK_LIMIT } from '../../src/data/looks.ts'
import type { Wardrobe } from '../../src/data/types.ts'
import { buildWardrobe, parseByosFeed, toFraming } from './byos.ts'
import { SchemaVersionError } from './feed.ts'
import { SyncGuardError } from './merge.ts'

const raw = readFileSync(join(import.meta.dirname, '__fixtures__', 'byos-feed.v1.json'), 'utf8')
const feed = parseByosFeed(raw)
const empty: Wardrobe = { looks: [], pieces: [], perfumes: [] }
const options = { hideTerms: ['secreta'], since: '2026-12-02T00:00:00Z', onDisk: () => true, versions: {} }

describe('buildWardrobe', () => {
  const { wardrobe, activity, skipped } = buildWardrobe(feed, empty, options)

  it('publica só os campos permitidos (nada de notas, datas de uso, volume…)', () => {
    const json = JSON.stringify(wardrobe)
    for (const word of ['notes', 'nota que nunca', 'observação privada', 'wornOn', 'WornOn', '2026-11-01', '2026-11-28', 'volumeMl', 'isAvailable', 'createdAt']) {
      expect(json).not.toContain(word)
    }
  })

  it('peças com nome privado ou categoria desconhecida ficam de fora (e o look com nome sensível)', () => {
    expect(wardrobe.pieces.map((piece) => piece.name)).toEqual(['Calça de Sarja', 'Camisa de Linho', 'Relógio Novo'])
    expect(skipped).toBe(3)
  })

  it('converte peça, foto e enquadramento como a exportação manual', () => {
    expect(wardrobe.pieces[0]).toEqual({
      id: 'calca-de-sarja',
      sourceId: '00000000-0000-0000-0000-00000000a002',
      name: 'Calça de Sarja',
      category: 'Bottom',
      color: 'Navy',
      secondaryColor: 'Beige',
      styles: ['SmartCasual'],
      occasions: ['Work'],
      photo: '/images/wardrobe/calca-de-sarja.webp',
      framing: { x: 40, y: 62.6, zoom: 1.26 },
    })
    expect(wardrobe.pieces[1]).toMatchObject({ styles: ['Casual'], framing: undefined })
    expect(wardrobe.perfumes[0]).toMatchObject({ id: 'perfume-marca-teste-bleu', framing: { fit: 'contain' } })
  })

  it('looks iguais (mesmo nome e peças) viram um só, somando os usos', () => {
    const friday = wardrobe.looks.filter((look) => look.name === 'Look de Sexta')
    expect(friday).toHaveLength(1)
    expect(friday[0]).toMatchObject({ wears: 5, rating: 'Like', pieces: ['calca-de-sarja', 'camisa-de-linho'], perfume: { name: 'Bleu', brand: 'Marca Teste' } })
  })

  it('look com termo sensível não é gravado (nem oculto: o repositório é público) e não vira novidade', () => {
    expect(JSON.stringify(wardrobe)).not.toContain('Reunião')
    expect(activity.map((item) => item.id)).toEqual(['look-new:look-do-domingo', 'piece-new:relogio-novo'])
  })

  it('looks do último uso para o mais antigo (a data do uso não é gravada)', () => {
    expect(wardrobe.looks.map((look) => look.name)).toEqual(['Look do Domingo', 'Look de Sexta'])
  })

  it(`só os ${LOOK_LIMIT} looks usados mais recentemente; look sem data de uso fica de fora`, () => {
    const base = JSON.parse(raw)
    const template = base.looks[2]
    const many = Array.from({ length: LOOK_LIMIT + 2 }, (_, n) => ({
      ...template,
      id: `00000000-0000-0000-0000-0000000d${String(n).padStart(4, '0')}`,
      name: `Look ${String(n + 1).padStart(2, '0')}`,
      lastWornOn: `2026-11-${String(n + 1).padStart(2, '0')}`,
    }))
    const unworn = { ...template, id: '00000000-0000-0000-0000-00000000e001', name: 'Look Nunca Usado', lastWornOn: null }
    const result = buildWardrobe({ ...base, looks: [...many, unworn] }, empty, options)
    const names = result.wardrobe.looks.map((look) => look.name)
    expect(names).toHaveLength(LOOK_LIMIT)
    expect(names[0]).toBe(`Look ${String(LOOK_LIMIT + 2)}`)
    expect(names).not.toContain('Look 01')
    expect(names).not.toContain('Look 02')
    expect(names).not.toContain('Look Nunca Usado')
    expect(result.skipped).toBe(2 + 3)
  })

  it('um look oculto não ocupa lugar entre os mostrados', () => {
    const base = JSON.parse(raw)
    const template = base.looks[2]
    const many = Array.from({ length: LOOK_LIMIT + 1 }, (_, n) => ({
      ...template,
      id: `00000000-0000-0000-0000-0000000d${String(n).padStart(4, '0')}`,
      name: `Look ${String(n + 1).padStart(2, '0')}`,
      lastWornOn: `2026-11-${String(n + 1).padStart(2, '0')}`,
    }))
    const current: Wardrobe = { pieces: [], perfumes: [], looks: [{ id: 'oculto', sourceId: many[LOOK_LIMIT].id, name: `Look ${LOOK_LIMIT + 1}`, wears: 1, pieces: ['camisa-de-linho'], hidden: true }] }
    const result = buildWardrobe({ ...base, looks: many }, current, options)
    expect(result.wardrobe.looks).toHaveLength(LOOK_LIMIT + 1)
    expect(result.wardrobe.looks[0]).toMatchObject({ id: 'oculto', hidden: true })
    expect(result.wardrobe.looks.filter((look) => !look.hidden)).toHaveLength(LOOK_LIMIT)
  })

  it('primeira sincronização: um look antigo que não estava no site entra na lista de exclusão e continua fora', () => {
    const manual: Wardrobe = { pieces: [], perfumes: [], looks: [{ id: 'outro', name: 'Outro Look', wears: 0, pieces: [] }] }
    const first = buildWardrobe(feed, manual, options)
    expect(first.newlyExcluded).toEqual(['00000000-0000-0000-0000-00000000c001', '00000000-0000-0000-0000-00000000c002'])
    expect(first.wardrobe.looks.map((look) => look.name)).toEqual(['Look do Domingo'])
    // A calça só estava no look excluído: também fica de fora.
    expect(first.wardrobe.pieces.map((piece) => piece.name)).toEqual(['Camisa de Linho', 'Relógio Novo'])

    const next = buildWardrobe(feed, first.wardrobe, { ...options, excludedLooks: first.newlyExcluded })
    expect(next.newlyExcluded).toEqual([])
    expect(next.wardrobe.looks.map((look) => look.name)).toEqual(['Look do Domingo'])
  })

  it('a primeira sincronização adota a exportação manual: ids, fotos e curadoria ficam', () => {
    const manual: Wardrobe = {
      pieces: [
        { id: 'camisa-linho-manual', name: 'Camisa de Linho', category: 'Top', color: 'White', styles: [], occasions: [], photo: '/images/wardrobe/camisa-linho-manual.webp' },
        { id: 'calca-de-sarja', name: 'Calça de Sarja', category: 'Bottom', color: 'Navy', styles: [], occasions: [] },
      ],
      perfumes: [],
      looks: [{ id: 'sexta', name: 'Look de Sexta', wears: 1, pieces: ['calca-de-sarja', 'camisa-linho-manual'], hidden: true }],
    }
    const adopted = buildWardrobe(feed, manual, options)
    expect(adopted.wardrobe.pieces.find((piece) => piece.name === 'Camisa de Linho')?.id).toBe('camisa-linho-manual')
    const friday = adopted.wardrobe.looks.find((look) => look.name === 'Look de Sexta')
    expect(friday).toMatchObject({ id: 'sexta', hidden: true, sourceId: '00000000-0000-0000-0000-00000000c001' })
    expect(adopted.removed).toEqual([])
  })

  it('o que saiu do feed sai do site', () => {
    const first = buildWardrobe(feed, empty, options).wardrobe
    const withExtra: Wardrobe = { ...first, pieces: [...first.pieces, { id: 'velha', sourceId: 'x', name: 'Peça Vendida', category: 'Top', color: 'Red', styles: [], occasions: [] }] }
    const next = buildWardrobe(feed, withExtra, options)
    expect(next.removed).toEqual(['Peça Vendida'])
    expect(next.wardrobe.pieces.map((piece) => piece.id)).not.toContain('velha')
  })

  it('um feed que apagaria mais da metade é recusado', () => {
    const first = buildWardrobe(feed, empty, options).wardrobe
    const almostEmpty = { ...JSON.parse(raw), pieces: [], looks: [], perfumes: [] }
    expect(() => buildWardrobe(almostEmpty, first, options)).toThrow(SyncGuardError)
  })

  it('é determinístico', () => {
    expect(JSON.stringify(buildWardrobe(feed, wardrobe, options).wardrobe)).toBe(JSON.stringify(wardrobe))
  })

  it('pede só as fotos que faltam ou mudaram de versão', () => {
    const missing = buildWardrobe(feed, empty, { ...options, onDisk: () => false })
    expect(missing.images.map((job) => job.sitePath)).toEqual([
      '/images/wardrobe/camisa-de-linho.webp',
      '/images/wardrobe/calca-de-sarja.webp',
      '/images/wardrobe/perfume-marca-teste-bleu.webp',
    ])
    expect(missing.wardrobe.pieces.every((piece) => piece.photo === undefined)).toBe(true)
    const changed = buildWardrobe(feed, empty, { ...options, versions: { '/images/wardrobe/calca-de-sarja.webp': 'antiga' } })
    expect(changed.images.map((job) => job.sitePath)).toEqual(['/images/wardrobe/calca-de-sarja.webp'])
  })
})

describe('feed do BYOS', () => {
  it('recusa outra versão do contrato', () => {
    expect(() => parseByosFeed(raw.replace('"schemaVersion": 1', '"schemaVersion": 2'))).toThrow(SchemaVersionError)
  })

  it('recusa o feed de outra fonte', () => {
    expect(() => parseByosFeed(raw.replace('"source": "byos"', '"source": "byol"'))).toThrow('não é do BYOS')
  })

  it('enquadramento padrão fica de fora', () => {
    expect(toFraming({ path: 'p', version: 'v', framing: { x: 50, y: 50, zoom: 1, fit: 'Cover' } })).toBeUndefined()
  })
})
