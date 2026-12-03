import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Button, buttonVariants } from './button'
import { UIProvider } from './ui-provider'

describe('buttonVariants', () => {
  it('usa cantos retos no look square e pílula no rounded', () => {
    expect(buttonVariants({ look: 'square' })).not.toContain('rounded-full')
    expect(buttonVariants({ look: 'rounded' })).toContain('rounded-full')
  })

  it('aplica a borda mais leve só no botão de ícone com contorno', () => {
    expect(buttonVariants({ look: 'square', variant: 'outline', size: 'icon' })).toContain('border-line')
    expect(buttonVariants({ look: 'square', variant: 'outline' })).toContain('border-line-strong')
  })

  it('deixa a classe extra vencer no merge', () => {
    expect(buttonVariants({ look: 'rounded', className: 'px-8' })).toContain('px-8')
    expect(buttonVariants({ look: 'rounded', className: 'px-8' })).not.toContain('px-5')
  })
})

describe('Button', () => {
  it('lê o look do UIProvider', () => {
    render(
      <UIProvider look="square">
        <Button>Salvar</Button>
      </UIProvider>,
    )
    const button = screen.getByRole('button', { name: 'Salvar' })
    expect(button).not.toHaveClass('rounded-full')
    expect(button).toHaveAttribute('data-variant', 'default')
  })

  it('dá prioridade à prop look sobre o provider', () => {
    render(
      <UIProvider look="square">
        <Button look="rounded">Salvar</Button>
      </UIProvider>,
    )
    expect(screen.getByRole('button', { name: 'Salvar' })).toHaveClass('rounded-full')
  })

  it('com asChild, aplica o visual no elemento filho', () => {
    render(
      <Button asChild variant="outline">
        <a href="/curriculo.pdf">Baixar</a>
      </Button>,
    )
    const link = screen.getByRole('link', { name: 'Baixar' })
    expect(link).toHaveAttribute('data-slot', 'button')
    expect(link).toHaveAttribute('data-variant', 'outline')
  })
})
