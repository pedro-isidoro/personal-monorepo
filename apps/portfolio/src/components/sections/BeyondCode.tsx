import { ArrowUpRight, ChefHat } from 'lucide-react'
import { sectionPath } from '../../content/sections'
import { site } from '../../content/site.config'
import { SectionFrame } from '../layout/SectionFrame'
import { Button } from '@personal/shared/components/button'
import { ExternalLink } from '../ui/ExternalLink'

export function BeyondCode() {
  const host = new URL(site.hobbiesUrl).host

  return (
    <SectionFrame id="alem-do-codigo" path={sectionPath('alem-do-codigo')} title="Além do código">
      <div className="lg:pl-[14rem]">
        <article className="panel ticks grid gap-6 p-4 md:p-8 md:grid-cols-[auto_1fr] md:gap-8">
          <div className="grid size-12 place-items-center border border-line-strong text-accent">
            <ChefHat aria-hidden className="size-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-h3 font-medium text-ink">Hobbies &amp; Receitas</h3>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-ok-ink">
                <span aria-hidden className="size-1.5 rounded-full bg-ok" />
                em evolução contínua
              </span>
            </div>
            <p className="mt-3 max-w-[68ch] text-ink-muted">
              Código é uma parte importante do meu dia, mas não o dia inteiro. Hobbies &amp; Receitas é o meu projeto
              pessoal para o que gosto de fazer fora do trabalho — publicado na web e evoluindo aos poucos.
            </p>
            <Button asChild variant="outline" className="mt-6">
              <ExternalLink href={site.hobbiesUrl}>
                Abrir {host}
                <ArrowUpRight aria-hidden className="size-4" />
              </ExternalLink>
            </Button>
          </div>
        </article>
      </div>
    </SectionFrame>
  )
}
