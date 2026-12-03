import { describe, expect, it } from 'vitest'
import { experience } from '../../content/experience'
import { COMPANY_ID, isCardLit, isStackLit, isUsedAtWork } from './highlight'

const api = experience.deliveries.find((d) => d.id === 'api')!

describe('destaque cruzado entre experiência e stack', () => {
  it('sem destaque, nada acende', () => {
    expect(isCardLit(null, 'api')).toBe(false)
    expect(isStackLit(null, 'react')).toBe(false)
  })

  it('focar um card acende o próprio card e a stack que ele cita', () => {
    const h = { source: 'card', id: 'api' } as const
    expect(isCardLit(h, 'api')).toBe(true)
    expect(isCardLit(h, 'monorepo')).toBe(false)
    expect(isStackLit(h, 'axios')).toBe(true)
    expect(isStackLit(h, 'node')).toBe(false)
  })

  it('focar o painel da empresa acende toda a stack da empresa', () => {
    const h = { source: 'card', id: COMPANY_ID } as const
    for (const id of experience.stack) expect(isStackLit(h, id), id).toBe(true)
  })

  it('focar um item da stack acende os cards que o citam', () => {
    const h = { source: 'stack', id: 'rhf' } as const
    expect(api.stack).toContain('rhf')
    expect(isCardLit(h, 'api')).toBe(true)
    expect(isCardLit(h, 'workflow')).toBe(false)
    expect(isStackLit(h, 'rhf')).toBe(true)
    expect(isStackLit(h, 'axios')).toBe(false)
  })

  it('isUsedAtWork separa o que é da empresa do que é estudo', () => {
    expect(isUsedAtWork('react')).toBe(true)
    expect(isUsedAtWork('claude-code')).toBe(true)
    expect(isUsedAtWork('salesforce')).toBe(false)
  })
})
