import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { Dialog, DialogContent, DialogTitle } from './dialog'

/** Dialog aberto por estado (sem DialogTrigger), como as gavetas e a receita aberta. */
function StateDialog({ autofocusTitle }: { autofocusTitle: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Abrir receita
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle {...(autofocusTitle ? { 'data-autofocus': true, tabIndex: -1 } : {})}>Pão Brioche</DialogTitle>
          <a href="/fonte">Ver fonte</a>
          <button type="button" onClick={() => setOpen(false)}>
            Fechar
          </button>
        </DialogContent>
      </Dialog>
    </>
  )
}

describe('Dialog (foco)', () => {
  it('ao abrir, foca o elemento com data-autofocus', async () => {
    const user = userEvent.setup()
    render(<StateDialog autofocusTitle />)
    await user.click(screen.getByRole('button', { name: 'Abrir receita' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText('Pão Brioche')).toHaveFocus()
  })

  it('sem data-autofocus, foca o primeiro focável, incluindo links', async () => {
    const user = userEvent.setup()
    render(<StateDialog autofocusTitle={false} />)
    await user.click(screen.getByRole('button', { name: 'Abrir receita' }))
    expect(screen.getByRole('link', { name: 'Ver fonte' })).toHaveFocus()
  })

  it('o Esc fecha e o foco volta para quem abriu', async () => {
    const user = userEvent.setup()
    render(<StateDialog autofocusTitle />)
    const opener = screen.getByRole('button', { name: 'Abrir receita' })
    await user.click(opener)
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(opener).toHaveFocus()
  })
})
