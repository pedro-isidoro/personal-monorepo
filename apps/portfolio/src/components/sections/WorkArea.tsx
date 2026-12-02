import { useMemo, useState } from 'react'
import { Experience } from './Experience'
import { HighlightContext, type Highlight } from './highlight'
import { Stack } from './Stack'

/**
 * apps/experiencia consome packages/stack: no desktop as duas ficam lado a lado
 * (stack fixa à direita) para que o destaque cruzado seja visível; no celular,
 * empilham na ordem normal de leitura.
 */
export function WorkArea() {
  const [highlight, setHighlight] = useState<Highlight>(null)
  const value = useMemo(() => ({ highlight, setHighlight }), [highlight])

  return (
    <HighlightContext.Provider value={value}>
      <div className="grid gap-16 border-t border-line py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-10">
        <Experience />
        <div className="border-t border-line pt-16 lg:sticky lg:top-24 lg:self-start lg:border-t-0 lg:pt-0">
          <Stack />
        </div>
      </div>
    </HighlightContext.Provider>
  )
}
