import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { recipeBySlug, recipes } from '../data/recipes'
import { appRoutes } from './router'

function renderAt(path: string) {
  const router = createMemoryRouter(appRoutes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
  return router
}

const cakes = recipes.filter((r) => r.category === 'bolos')
const status = () => screen.getByText(/^\d+ receitas?/)

describe('lista de receitas', () => {
  it('o início mostra todas as receitas', () => {
    renderAt('/')
    expect(status()).toHaveTextContent(`${recipes.length} receitas`)
    expect(screen.getAllByRole('button', { name: /Ver receita/ })).toHaveLength(recipes.length)
  })

  it('o caminho da categoria filtra a lista e marca a aba', () => {
    renderAt('/bolos')
    expect(status()).toHaveTextContent(`${cakes.length} receitas em Bolos`)
    expect(screen.getByRole('link', { name: /^Bolos/ })).toHaveAttribute('aria-current', 'page')
  })

  it('a busca filtra pelo ingrediente e mostra o que a receita leva', async () => {
    const user = userEvent.setup()
    renderAt('/')
    await user.type(screen.getByRole('searchbox', { name: 'Buscar por receita ou ingrediente' }), 'cenoura')
    const cards = screen.getAllByRole('button', { name: /Ver receita/ })
    expect(cards.length).toBeGreaterThan(0)
    for (const card of cards) expect(card).toHaveTextContent(/cenoura/i)
  })

  it('"/" leva o foco para a busca', async () => {
    const user = userEvent.setup()
    renderAt('/')
    await user.keyboard('/')
    expect(screen.getByRole('searchbox')).toHaveFocus()
  })

  it('categoria sem receitas mostra o estado vazio com saída', () => {
    renderAt('/salgados')
    expect(screen.getByText('Ainda não há salgados por aqui')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Ver todas as categorias' })).toBeInTheDocument()
  })

  it('busca sem resultado oferece limpar a busca', async () => {
    const user = userEvent.setup()
    renderAt('/')
    await user.type(screen.getByRole('searchbox'), 'xyzxyz')
    const empty = screen.getByText('Nenhuma receita com “xyzxyz”').closest<HTMLElement>('[data-slot=empty]')!
    await user.click(within(empty).getByRole('button', { name: 'Limpar busca' }))
    expect(status()).toHaveTextContent(`${recipes.length} receitas`)
    expect(screen.getByRole('searchbox')).toHaveFocus()
  })
})

describe('receita aberta', () => {
  it('o caminho da receita abre o painel com o título', async () => {
    const brioche = recipeBySlug.get('pao-brioche')!
    renderAt('/paes/receitas/pao-brioche')
    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByRole('heading', { name: brioche.title })).toBeInTheDocument()
  })

  it('abrir um card empilha o caminho, e fechar volta para a lista', async () => {
    const user = userEvent.setup()
    const router = renderAt('/bolos')
    await user.click(screen.getAllByRole('button', { name: /Ver receita/ })[0])
    expect(router.state.location.pathname).toBe(`/bolos/receitas/${cakes[0].slug}`)
    await user.keyboard('{Escape}')
    await waitFor(() => expect(router.state.location.pathname).toBe('/bolos'))
  })

  it('receita desconhecida volta para a lista da categoria', async () => {
    const router = renderAt('/bolos/receitas/nao-existe')
    await waitFor(() => expect(router.state.location.pathname).toBe('/bolos'))
  })
})

describe('404', () => {
  it('um caminho inexistente mostra a página de erro', () => {
    renderAt('/nao/existe')
    expect(screen.getByRole('heading', { name: 'Esta página não existe' })).toBeInTheDocument()
  })
})
