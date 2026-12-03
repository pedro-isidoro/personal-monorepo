import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { UIProvider } from '@personal/shared/components/ui-provider'
import { site } from '../../content/site.config'
import { Projects } from './Projects'

function renderProjects() {
  render(
    <UIProvider look="square">
      <Projects />
    </UIProvider>,
  )
}

describe('Projetos', () => {
  it('mostra o card do personal-monorepo com o link do repositório e os testes', () => {
    renderProjects()
    expect(screen.getByRole('link', { name: /Ver no GitHub/ })).toHaveAttribute('href', 'https://github.com/pedro-isidoro/personal-monorepo')
    expect(screen.getByText(/Testes com Vitest e Testing Library/)).toBeInTheDocument()
  })

  it('o dialog de telas tem uma aba por app, e o carrossel mostra desktop e celular', async () => {
    const user = userEvent.setup()
    renderProjects()
    await user.click(screen.getByRole('button', { name: 'Ver telas dos apps' }))

    const dialog = screen.getByRole('dialog', { name: 'Telas dos apps' })
    const tabs = await within(dialog).findAllByRole('tab')
    expect(tabs.map((t) => t.textContent)).toEqual([expect.stringMatching(/^Hobbies/), expect.stringMatching(/^Receitas/)])
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true')

    const panel = within(dialog).getByRole('tabpanel')
    expect(within(panel).getAllByRole('img', { name: /Início/ }).map((img) => img.getAttribute('src'))).toEqual(
      expect.arrayContaining(['/projects/hobbies-inicio-desktop.webp', '/projects/hobbies-inicio-mobile.webp']),
    )
    expect(within(panel).getByRole('link', { name: /Abrir site/ })).toHaveAttribute('href', site.hobbiesUrl)

    await user.click(tabs[1])
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true')
    expect(within(within(dialog).getByRole('tabpanel')).getByRole('link', { name: /Abrir site/ })).toHaveAttribute('href', site.recipesUrl)
  })
})
