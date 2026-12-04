import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { ActivityItem } from '../../data/types'
import { NewsStrip } from './NewsStrip'

const items: ActivityItem[] = [
  { id: 'film-watched:letterboxd-watch-1', kind: 'film-watched', date: '2026-12-01', title: 'Filme Teste', ref: 'letterboxd-watch-1' },
  { id: 'book-finished:livro:2026', kind: 'book-finished', date: '2026-12-04', title: 'Livro Teste', ref: 'livro' },
  { id: 'look-new:look', kind: 'look-new', date: '2026-12-03', title: 'Look Teste', ref: 'look' },
]

describe('NewsStrip', () => {
  it('lista as novidades, da mais recente à mais antiga, com o tipo e a data', () => {
    render(<NewsStrip items={items} onOpen={() => {}} />)
    const list = within(screen.getByRole('region', { name: 'Novidades' }))
    const buttons = list.getAllByRole('button')
    expect(buttons.map((b) => b.textContent)).toEqual([
      'Livro concluído · 4 de dezLivro Teste',
      'Look novo · 3 de dezLook Teste',
      'Filme assistido · 1 de dezFilme Teste',
    ])
    expect(list.getByText('4 de dez')).toHaveAttribute('dateTime', '2026-12-04')
  })

  it('abre a gaveta do hobby de cada novidade', async () => {
    const onOpen = vi.fn()
    const user = userEvent.setup()
    render(<NewsStrip items={items} onOpen={onOpen} />)
    await user.click(screen.getByRole('button', { name: /Livro Teste/ }))
    await user.click(screen.getByRole('button', { name: /Look Teste/ }))
    await user.click(screen.getByRole('button', { name: /Filme Teste/ }))
    expect(onOpen.mock.calls).toEqual([['leitura'], ['moda'], ['cinema']])
  })

  it('sem novidades, a faixa não aparece', () => {
    const { container } = render(<NewsStrip items={[]} onOpen={() => {}} />)
    expect(container).toBeEmptyDOMElement()
  })
})
