import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { IconButton } from './icon-button'
import { UIProvider } from './ui-provider'

function renderButton(props: Partial<Parameters<typeof IconButton>[0]> = {}) {
  return render(
    <UIProvider look="rounded">
      <IconButton label="Fechar" {...props}>
        <svg aria-hidden />
      </IconButton>
    </UIProvider>,
  )
}

describe('IconButton', () => {
  it('usa o rótulo como nome acessível', () => {
    renderButton()
    const button = screen.getByRole('button', { name: 'Fechar' })
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveAttribute('data-size', 'icon')
  })

  it('mostra o tooltip ao receber foco pelo teclado', async () => {
    renderButton()
    await userEvent.tab()
    expect(screen.getByRole('button', { name: 'Fechar' })).toHaveFocus()
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Fechar')
  })

  it('com tooltipWhenDisabled, envolve o botão desabilitado num span', () => {
    renderButton({ tooltipWhenDisabled: true, disabled: true })
    const button = screen.getByRole('button', { name: 'Fechar' })
    expect(button).toBeDisabled()
    expect(button.parentElement?.tagName).toBe('SPAN')
  })
})
