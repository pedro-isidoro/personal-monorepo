import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { DiaryEntry } from '../../data/types'

// O mesmo filme registrado duas vezes no mesmo dia, com o mesmo link (caso real do Letterboxd ao
// registrar de novo): as chaves vêm do GUID, então as duas entradas aparecem e abrem certo.
const twice: DiaryEntry[] = [
  { guid: 'letterboxd-watch-20', slug: 'filme-x', title: 'Filme X', year: 2001, watched: '2026-12-02', rating: 4, rewatch: true, liked: true, review: ['Segunda vez, melhor.'], link: 'https://letterboxd.com/u/film/filme-x/' },
  { guid: 'letterboxd-watch-10', slug: 'filme-x', title: 'Filme X', year: 2001, watched: '2026-12-02', rating: 3, rewatch: false, liked: false, review: ['Primeira vez.'], link: 'https://letterboxd.com/u/film/filme-x/' },
]

vi.mock('../../data/letterboxd', async (importOriginal) => {
  const original = await importOriginal<typeof import('../../data/letterboxd')>()
  return { ...original, diary: twice, diaryHistory: twice }
})

const { LetterboxdSection } = await import('./LetterboxdSection')

describe('LetterboxdSection', () => {
  it('mostra as duas entradas do mesmo filme sem aviso de chave repetida', async () => {
    const consoleError = vi.spyOn(console, 'error')
    const user = userEvent.setup()
    render(<LetterboxdSection />)

    const diaryList = within(screen.getByRole('region', { name: 'Diário recente' }))
    const cards = diaryList.getAllByRole('button', { name: /Filme X/ })
    expect(cards).toHaveLength(2)
    expect(consoleError.mock.calls.flat().map(String).join('\n')).not.toContain('same key')

    await user.click(cards[1])
    expect(await screen.findByRole('dialog')).toHaveTextContent('Primeira vez.')
  })

  it('mostra quando o diário foi atualizado pela sincronização', () => {
    render(<LetterboxdSection />)
    expect(screen.getByText(/Diário atualizado em \d{2}\/\d{2}\/\d{4}\./)).toBeInTheDocument()
  })
})
