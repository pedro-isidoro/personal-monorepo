import { act, render, renderHook, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { setLocale, useLocale, useMessages } from '../hooks/use-locale'
import { LocaleSelect } from './locale-select'
import { UIProvider } from './ui-provider'

describe('useLocale', () => {
  it('começa em pt-BR, troca, salva a escolha e atualiza o lang do <html>', () => {
    const { result } = renderHook(() => useLocale())
    expect(result.current.locale).toBe('pt-BR')
    expect(document.documentElement.lang).toBe('pt-BR')

    act(() => result.current.setLocale('en'))
    expect(result.current.locale).toBe('en')
    expect(localStorage.getItem('locale')).toBe('en')
    expect(document.documentElement.lang).toBe('en')
  })

  it('useMessages devolve o dicionário do idioma atual', () => {
    const dictionaries = { 'pt-BR': { hi: 'Olá' }, 'pt-PT': { hi: 'Olá' }, en: { hi: 'Hello' } }
    const { result } = renderHook(() => useMessages(dictionaries))
    expect(result.current.hi).toBe('Olá')
    act(() => setLocale('en'))
    expect(result.current.hi).toBe('Hello')
  })
})

describe('LocaleSelect', () => {
  it('lista os três idiomas pelo nome e mostra o código do atual', async () => {
    const user = userEvent.setup()
    render(
      <UIProvider look="square">
        <LocaleSelect />
      </UIProvider>,
    )
    const select = screen.getByRole('combobox', { name: 'Idioma' })
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['Português (Brasil)', 'Português (Portugal)', 'English'])
    expect(screen.getByText('PT-BR')).toBeInTheDocument()

    await user.selectOptions(select, 'pt-PT')
    expect(screen.getByText('PT-PT')).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('pt-PT')

    await user.selectOptions(select, 'en')
    expect(screen.getByRole('combobox', { name: 'Language' })).toHaveValue('en')
  })

  it('o look vem do app, e a prop look tem prioridade', () => {
    const { container } = render(
      <UIProvider look="rounded">
        <LocaleSelect />
        <LocaleSelect look="square" />
      </UIProvider>,
    )
    const [inherited, square] = container.querySelectorAll('[data-slot=locale-select]')
    expect(inherited).toHaveClass('rounded-full')
    expect(square).not.toHaveClass('rounded-full')
    expect(square).toHaveClass('font-mono')
  })
})
