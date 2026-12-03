import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { PathTabs } from './path-tabs'

describe('PathTabs', () => {
  it('cada aba é um link para o próprio caminho, e só a atual é marcada', () => {
    render(
      <MemoryRouter>
        <PathTabs
          label="Categoria"
          value="bolos"
          to={(v) => (v === 'todas' ? '/' : `/${v}`)}
          options={[
            { value: 'todas', label: 'Todas', count: 17 },
            { value: 'bolos', label: 'Bolos', count: 3 },
          ]}
        />
      </MemoryRouter>,
    )
    expect(screen.getByRole('navigation', { name: 'Categoria' })).toBeInTheDocument()
    const all = screen.getByRole('link', { name: /Todas/ })
    const cakes = screen.getByRole('link', { name: /Bolos/ })
    expect(all).toHaveAttribute('href', '/')
    expect(cakes).toHaveAttribute('href', '/bolos')
    expect(cakes).toHaveAttribute('aria-current', 'page')
    expect(all).not.toHaveAttribute('aria-current')
    expect(cakes).toHaveTextContent('3')
  })
})
