import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { site } from '../../content/site.config'
import { Button } from '@personal/shared/components/button'
import { UIProvider } from '@personal/shared/components/ui-provider'
import { ResumeDialog } from './ResumeDialog'

// O pdf.js precisa de canvas e worker; aqui basta saber o que o dialog pede para mostrar.
vi.mock('./PdfPreview', () => ({
  PdfPreview: ({ url, label }: { url: string; label: string }) => <p>{`${label}: ${url}`}</p>,
}))

function renderResume() {
  render(
    <UIProvider look="square">
      <ResumeDialog>
        <Button>Ver currículo</Button>
      </ResumeDialog>
    </UIProvider>,
  )
  return screen.getByRole('button', { name: 'Ver currículo' })
}

describe('ResumeDialog', () => {
  it('abre a pré-visualização antes de oferecer o download', async () => {
    const user = userEvent.setup()
    await user.click(renderResume())

    const dialog = screen.getByRole('dialog', { name: 'Currículo' })
    expect(within(dialog).getByText('Currículo')).toHaveFocus()
    expect(await within(dialog).findByText(`Currículo de Pedro Isidoro: ${site.resume.url}`)).toBeInTheDocument()

    const download = within(dialog).getByRole('link', { name: 'Baixar PDF' })
    expect(download).toHaveAttribute('href', site.resume.url)
    expect(download).toHaveAttribute('download', site.resume.downloadName)

    const newTab = within(dialog).getByRole('link', { name: /Abrir em nova aba/ })
    expect(newTab).toHaveAttribute('href', site.resume.url)
    expect(newTab).toHaveAttribute('target', '_blank')
  })

  it('fecha pelo botão Fechar e devolve o foco ao botão que abriu', async () => {
    const user = userEvent.setup()
    const trigger = renderResume()
    await user.click(trigger)
    await user.click(screen.getByRole('button', { name: 'Fechar' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })
})
