import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { About } from './components/sections/About'
import { BeyondCode } from './components/sections/BeyondCode'
import { Contact } from './components/sections/Contact'
import { Education } from './components/sections/Education'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { WorkArea } from './components/sections/WorkArea'
import { Toaster } from './components/ui/sonner'
import { UIProvider } from '@personal/shared/components/ui-provider'
import { Analytics } from '@vercel/analytics/react'
import { useT } from './i18n'

export default function App() {
  const t = useT()
  return (
    <UIProvider look="square">
      <a
        href="#conteudo"
        className="sr-only z-50 bg-surface px-4 py-2 text-sm text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t.skipLink}
      </a>
      <Header />
      <main id="conteudo" className="mx-auto max-w-6xl px-4 md:px-8">
        <Hero />
        <About />
        <WorkArea />
        <Projects />
        <Education />
        <BeyondCode />
        <Contact />
      </main>
      <Footer />
      <Toaster />
      <Analytics />
    </UIProvider>
  )
}
