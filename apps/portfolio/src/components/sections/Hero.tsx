import { ArrowDown, FileText, MapPin } from 'lucide-react'
import { getProfile } from '../../content/profile'
import { useT } from '../../i18n'
import { site } from '../../content/site.config'
import { BrandIcon } from '../ui/BrandIcon'
import { Button } from '@personal/shared/components/button'
import { CopyEmailButton } from '../ui/CopyEmailButton'
import { ExternalLink } from '../ui/ExternalLink'
import { PathLabel } from '../ui/PathLabel'
import { ResumeDialog } from '../ui/ResumeDialog'
import { MonorepoDiagram } from './MonorepoDiagram'

export function Hero() {
  const t = useT()
  const profile = getProfile(t)
  return (
    <section id="inicio" aria-labelledby="hero-title" className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <PathLabel path={`~/${profile.handle}/README.md`} />

          <h1 id="hero-title" className="mt-6 text-display tracking-[-0.02em] text-ink md:text-display-lg">
            {profile.name}
          </h1>

          <p className="mt-4 font-display text-h3 font-medium text-ink">{profile.role}</p>
          <p className="mt-2 font-mono text-sm text-accent-ink">{profile.headlineStack.join(' · ')}</p>
          <p className="mt-4 max-w-xl text-ink-muted">{profile.focus}.</p>

          <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-ink-muted">
            <div className="flex items-center gap-2">
              <dt className="sr-only">{t.hero.location}</dt>
              <MapPin aria-hidden className="size-3.5" />
              <dd>{profile.location}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="sr-only">{t.hero.current}</dt>
              <span aria-hidden className="size-1.5 rounded-full bg-ok" />
              <dd>
                {profile.company} · <time dateTime={profile.since.iso}>{profile.since.label}</time> → {t.date.present}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <a href="#experiencia">
                {t.hero.viewExperience}
                <ArrowDown aria-hidden className="size-4" />
              </a>
            </Button>
            <ResumeDialog>
              <Button variant="outline">
                <FileText aria-hidden className="size-4" />
                {t.hero.viewResume}
              </Button>
            </ResumeDialog>
            <CopyEmailButton />
            <Button asChild variant="outline">
              <ExternalLink href={site.linkedinUrl}>
                <BrandIcon brand="linkedin" />
                {t.hero.openLinkedin}
              </ExternalLink>
            </Button>
          </div>
        </div>

        <div>
          <MonorepoDiagram />
        </div>
      </div>
    </section>
  )
}
