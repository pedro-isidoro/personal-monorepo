import { ExternalLink } from 'lucide-react'
import { tracks } from '../../data/music'
import { recipes } from '../../data/site'
import { useHobbies, useT } from '../../i18n'
import { Button } from '@personal/shared/components/button'
import { SectionTitle } from '../ui/Controls'
import { AudioPlayer } from './AudioPlayer'
import { PanelIntro } from './PanelIntro'

function FactList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="grid gap-3 @xl:grid-cols-3">
      {items.map((item) => (
        <li key={item.title} className="rounded-2xl border border-line bg-surface p-4">
          <p className="font-display font-semibold">{item.title}</p>
          <p className="mt-1 text-sm text-ink-muted">{item.text}</p>
        </li>
      ))}
    </ul>
  )
}

export function GymPanel() {
  const { gym } = useT()
  const { hobbyById } = useHobbies()
  return (
    <div className="@container flex flex-col gap-8">
      <PanelIntro hobby={hobbyById.academia} />
      <FactList items={gym.facts} />
    </div>
  )
}

export function MusicPanel() {
  const { music } = useT()
  const { hobbyById } = useHobbies()
  return (
    <div className="@container flex flex-col gap-8">
      <PanelIntro hobby={hobbyById.musica} />
      <FactList items={music.practice} />
      <section className="flex flex-col gap-4">
        <SectionTitle>{music.tracks}</SectionTitle>
        <AudioPlayer tracks={tracks} />
      </section>
    </div>
  )
}

export function RecipesPanel() {
  const t = useT()
  return (
    <div className="flex flex-col gap-6">
      <p className="max-w-[62ch] text-base md:text-lg">{t.recipes.text}</p>
      <Button asChild className="self-start">
        <a href={recipes.url} target="_blank" rel="noreferrer">
          {t.recipes.open}
          <ExternalLink aria-hidden className="size-4" />
          <span className="sr-only">{t.newTab}</span>
        </a>
      </Button>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <iframe
          src={recipes.url}
          title={t.recipes.preview}
          loading="lazy"
          className="h-[70dvh] w-full border-0"
        />
      </div>
    </div>
  )
}
