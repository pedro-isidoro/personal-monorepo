import { describe, expect, it } from 'vitest'
import { cn } from './utils'

describe('cn', () => {
  it('junta classes condicionais e ignora valores falsos', () => {
    const disabled = false as boolean
    expect(cn('a', disabled && 'b', undefined, null, { c: true, d: false })).toBe('a c')
  })

  it('resolve conflitos do Tailwind: a última classe vence', () => {
    expect(cn('px-2 text-sm', 'px-4')).toBe('text-sm px-4')
    expect(cn('bg-surface', 'bg-accent')).toBe('bg-accent')
  })
})
