import { ArrowUpRight, ChefHat } from 'lucide-react'
import { sectionPath } from '../../content/sections'
import { site } from '../../content/site.config'
import { useT } from '../../i18n'
import { SectionFrame } from '../layout/SectionFrame'
import { Button } from '@personal/shared/components/button'
import { ExternalLink } from '../ui/ExternalLink'

export function BeyondCode() {
  const t = useT()
  const beyond = t.beyond
  return (
    <SectionFrame id="alem-do-codigo" path={sectionPath('alem-do-codigo', t)} title={beyond.title}>
      <div className="lg:pl-[14rem]">
        <article className="panel ticks grid gap-6 p-4 md:p-8 md:grid-cols-[auto_1fr] md:gap-8">
          <div className="grid size-12 place-items-center border border-line-strong text-accent">
            <ChefHat aria-hidden className="size-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-h3 font-medium text-ink">{beyond.heading}</h3>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-ok-ink">
                <span aria-hidden className="size-1.5 rounded-full bg-ok" />
                {beyond.status}
              </span>
            </div>
            <p className="mt-3 max-w-[68ch] text-ink-muted">{beyond.text}</p>
            <Button asChild variant="outline" className="mt-6">
              <ExternalLink href={site.hobbiesUrl}>
                {beyond.openSite}
                <ArrowUpRight aria-hidden className="size-4" />
              </ExternalLink>
            </Button>
          </div>
        </article>
      </div>
    </SectionFrame>
  )
}
