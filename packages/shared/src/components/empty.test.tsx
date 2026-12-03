import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Empty, EmptyDescription, EmptyTitle } from './empty'

describe('Empty', () => {
  it('no align center, a descrição é um div e o texto fica centralizado', () => {
    render(
      <Empty>
        <EmptyTitle>Nada por aqui</EmptyTitle>
        <EmptyDescription>Tente outro filtro.</EmptyDescription>
      </Empty>,
    )
    expect(screen.getByText('Nada por aqui').closest('[data-slot=empty]')).toHaveClass('text-center')
    expect(screen.getByText('Tente outro filtro.').tagName).toBe('DIV')
  })

  it('no align start, a descrição é um parágrafo alinhado à esquerda', () => {
    render(
      <Empty align="start">
        <EmptyTitle>Nada por aqui</EmptyTitle>
        <EmptyDescription>Tente outro filtro.</EmptyDescription>
      </Empty>,
    )
    expect(screen.getByText('Nada por aqui').closest('[data-slot=empty]')).toHaveAttribute('data-align', 'start')
    expect(screen.getByText('Tente outro filtro.').tagName).toBe('P')
  })
})
