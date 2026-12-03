import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { appRoutes } from './router'

function renderAt(path: string) {
  const router = createMemoryRouter(appRoutes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
  return router
}

describe('rotas do app', () => {
  it('a página inicial mostra o grid sem gaveta aberta', () => {
    renderAt('/')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /Leitor em construção/ }).length).toBeGreaterThan(0)
  })

  it('o caminho /leitura/lidos abre a gaveta de leitura com o filtro Lidos marcado', async () => {
    renderAt('/leitura/lidos')
    const dialog = await screen.findByRole('dialog')
    expect(dialog).toHaveTextContent('Leitor em construção')
    expect(screen.getByRole('link', { name: /^Lidos/ })).toHaveAttribute('aria-current', 'page')
  })

  it('um filtro desconhecido volta para a gaveta sem filtro', async () => {
    const router = renderAt('/cinema/xyz')
    await waitFor(() => expect(router.state.location.pathname).toBe('/cinema'))
    expect(await screen.findByRole('dialog')).toBeInTheDocument()
  })

  it('abrir um card leva ao caminho da gaveta, e fechar volta para o início', async () => {
    const user = userEvent.setup()
    const router = renderAt('/')
    await user.click(screen.getAllByRole('button', { name: /Leitor em construção/ })[0])
    expect(router.state.location.pathname).toBe('/leitura')
    await user.keyboard('{Escape}')
    await waitFor(() => expect(router.state.location.pathname).toBe('/'))
  })

  it('um caminho inexistente mostra a página 404', () => {
    renderAt('/nao-existe')
    expect(screen.getByRole('heading', { name: 'Esta página não existe' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Voltar para o início' })).toHaveAttribute('href', '/')
  })
})
