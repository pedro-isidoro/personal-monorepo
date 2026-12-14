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
import type { HobbyId, PanelId } from '../data/types'
import { useHobbies, useT } from '../i18n'

const bodies: Record<PanelId, ComponentType> = {
  academia: GymPanel,
  cinema: CinemaPanel,
  leitura: ReadingPanel,
  musica: MusicPanel,
  moda: FashionPanel,
  receitas: RecipesPanel,
}

/** Sobretítulo e título da gaveta, no idioma atual. */
function usePanelHeading() {
  const t = useT()
  const { hobbyById } = useHobbies()
  return (id: PanelId) =>
    id === 'receitas'
      ? { kicker: t.panel.extra, title: t.recipes.title }
      : { kicker: t.panel.hobbyKicker(hobbyById[id as HobbyId].number), title: hobbyById[id as HobbyId].title }
}

/** Início: grid Bento. A gaveta do hobby abre por cima quando o caminho é /cinema, /leitura… */
export function HomePage() {
  const { panel } = usePanelPath()
  const navigate = useNavigate()
  const heading = usePanelHeading()

  const open = (id: PanelId) => navigate(routes.panel(id))
  const close = () => navigate(routes.home)

  // Mantém o último painel montado enquanto a gaveta anima a saída.
  const [lastPanel, setLastPanel] = useState(panel)
  if (panel !== null && panel !== lastPanel) setLastPanel(panel)
  const shownId = panel ?? lastPanel
  const active = shownId ? { ...heading(shownId), Body: bodies[shownId] } : null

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
