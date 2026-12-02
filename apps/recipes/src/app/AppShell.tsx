import { Outlet } from 'react-router'
import { Footer, Header } from '../components/layout/Layout'
import { UIProvider } from '@personal/shared/components/ui-provider'

/** Moldura comum: cabeçalho, a página da rota e rodapé. */
export function AppShell() {
  return (
    <UIProvider look="rounded">
      <a
        href="#receitas"
        className="sr-only z-50 rounded-full bg-ink px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para as receitas
      </a>
      <Header />
      <Outlet />
      <Footer />
    </UIProvider>
  )
}
