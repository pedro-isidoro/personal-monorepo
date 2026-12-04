import { useState, type ComponentType } from 'react'
import { useNavigate } from 'react-router'
import { routes } from '../app/routes'
import { usePanelPath } from '../app/usePanelPath'
import { BentoGrid, RecipesStrip } from '../components/bento/BentoGrid'
import { NewsStrip } from '../components/bento/NewsStrip'
import { Hero } from '../components/layout/Layout'
import { CinemaPanel } from '../components/panels/CinemaPanel'
import { FashionPanel } from '../components/panels/FashionPanel'
import { ReadingPanel } from '../components/panels/ReadingPanel'
import { GymPanel, MusicPanel, RecipesPanel } from '../components/panels/SimplePanels'
import { PanelShell } from '../components/ui/PanelShell'
import { Sheet, SheetContent } from '../components/ui/sheet'
import { hobbyById } from '../data/hobbies'
import { recipes } from '../data/site'
import type { PanelId } from '../data/types'

const panels: Record<PanelId, { kicker: string; title: string; Body: ComponentType }> = {
  academia: { kicker: `${hobbyById.academia.number} · Hobby`, title: hobbyById.academia.title, Body: GymPanel },
  cinema: { kicker: `${hobbyById.cinema.number} · Hobby`, title: hobbyById.cinema.title, Body: CinemaPanel },
  leitura: { kicker: `${hobbyById.leitura.number} · Hobby`, title: hobbyById.leitura.title, Body: ReadingPanel },
  musica: { kicker: `${hobbyById.musica.number} · Hobby`, title: hobbyById.musica.title, Body: MusicPanel },
  moda: { kicker: `${hobbyById.moda.number} · Hobby`, title: hobbyById.moda.title, Body: FashionPanel },
  receitas: { kicker: 'Extra', title: recipes.title, Body: RecipesPanel },
}

/** Início: grid Bento. A gaveta do hobby abre por cima quando o caminho é /cinema, /leitura… */
export function HomePage() {
  const { panel } = usePanelPath()
  const navigate = useNavigate()

  const open = (id: PanelId) => navigate(routes.panel(id))
  const close = () => navigate(routes.home)

  // Mantém o último painel montado enquanto a gaveta anima a saída.
  const [lastPanel, setLastPanel] = useState(panel)
  if (panel !== null && panel !== lastPanel) setLastPanel(panel)
  const shownId = panel ?? lastPanel
  const active = shownId ? panels[shownId] : null

  return (
    <>
      <main id="conteudo" className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-5 pb-16 md:gap-16 md:px-8">
        <Hero />
        <div className="flex flex-col gap-3">
          <BentoGrid onOpen={open} />
          <RecipesStrip onOpen={() => open('receitas')} />
        </div>
        <NewsStrip onOpen={open} />
      </main>

      <Sheet open={panel !== null} onOpenChange={(open) => !open && close()}>
        <SheetContent>
          {active && shownId && (
            <PanelShell key={shownId} kicker={active.kicker} title={active.title} onClose={close}>
              <active.Body />
            </PanelShell>
          )}
        </SheetContent>
      </Sheet>
    </>
  )
}
