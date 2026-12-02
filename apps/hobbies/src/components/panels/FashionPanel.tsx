import { Droplets, Heart, ThumbsDown } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Navigate } from 'react-router'
import { routes } from '../../app/routes'
import { usePanelPath } from '../../app/usePanelPath'
import { byosFeatures, styleStudies } from '../../data/fashion'
import { hobbyById } from '../../data/hobbies'
import type { Look, Occasion } from '../../data/types'
import { plural } from '../../lib/text'
import {
  accessories,
  categoryLabel,
  colorLabel,
  concentrationLabel,
  familyLabel,
  lookPieces,
  looks,
  occasionLabel,
  perfumes,
  styleLabel,
} from '../../lib/wardrobe'
import { Button } from '@personal/shared/components/button'
import { EmptyState, ResultCount, SectionTitle } from '../ui/Controls'
import { Dialog, DialogContent, DialogTitle } from '@personal/shared/components/dialog'
import { FramedImage } from '../ui/FramedImage'
import { PathTabs } from '@personal/shared/components/path-tabs'
import { PanelIntro } from './PanelIntro'

type OccasionFilter = 'todos' | Occasion

/** Ocasiões presentes nos looks, na ordem em que aparecem pela primeira vez. */
const occasionsInUse = [...new Set(looks.map((l) => l.occasion).filter((o): o is Occasion => o !== undefined))]
const countFor = (o: Occasion) => looks.filter((l) => l.occasion === o).length

/** Ocasião no caminho: /moda/trabalho, /moda/festa… */
const occasionSlug: Record<Occasion, string> = {
  Everyday: 'dia-a-dia',
  Work: 'trabalho',
  Formal: 'formal',
  Party: 'festa',
  Beach: 'praia',
  Workout: 'atividade-fisica',
}
const occasionBySlug = new Map(
  occasionsInUse.map((o) => [occasionSlug[o], o]),
)

/** Looks do dia a dia primeiro; treino por último (são muitos e parecidos). */
const orderedLooks = [...looks].sort(
  (a, b) => Number(a.occasion === 'Workout') - Number(b.occasion === 'Workout') || b.wears - a.wears,
)

export function FashionPanel() {
  const { filter } = usePanelPath()
  const pathOccasion = filter ? occasionBySlug.get(filter) : undefined
  const occasion: OccasionFilter = pathOccasion ?? 'todos'
  const [selected, setSelected] = useState<Look | null>(null)

  const visible = useMemo(
    () => orderedLooks.filter((l) => occasion === 'todos' || l.occasion === occasion),
    [occasion],
  )

  // Filtro desconhecido no endereço (/moda/xyz): volta para a gaveta sem filtro.
  if (filter && !pathOccasion) return <Navigate to={routes.panel('moda')} replace />

  return (
    <div className="@container flex flex-col gap-10">
      <PanelIntro hobby={hobbyById.moda} />

      <ul className="grid gap-3 @xl:grid-cols-3">
        {styleStudies.map((item) => (
          <li key={item.title} className="rounded-2xl border border-line bg-surface p-4">
            <p className="font-display font-semibold">{item.title}</p>
            <p className="mt-1 text-sm text-ink-muted">{item.text}</p>
          </li>
        ))}
      </ul>

      {/* Looks */}
      <section className="flex flex-col gap-4">
        <div>
          <SectionTitle>Looks montados no BYOS</SectionTitle>
          <p className="mt-1 text-sm text-ink-muted">Combinações que montei e usei, com as peças do meu armário.</p>
        </div>
        <PathTabs<OccasionFilter>
          gutter={5}
          label="Ocasião"
          value={occasion}
          to={(o) => routes.panel('moda', o === 'todos' ? undefined : occasionSlug[o])}
          options={[
            { value: 'todos', label: 'Todos', count: looks.length },
            ...occasionsInUse.map((o) => ({ value: o, label: occasionLabel[o], count: countFor(o) })),
          ]}
        />
        <ResultCount>{plural(visible.length, 'look', 'looks')}</ResultCount>
        {visible.length === 0 ? (
          <EmptyState title="Nenhum look nesta ocasião">Escolha outra ocasião ou volte para Todos.</EmptyState>
        ) : (
          <ul className="grid grid-cols-2 gap-4 @2xl:grid-cols-3">
            {visible.map((look) => (
              <li key={look.id}>
                <LookCard look={look} onOpen={() => setSelected(look)} />
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Acessórios */}
      <section className="flex flex-col gap-4">
        <SectionTitle>Acessórios</SectionTitle>
        <ul className="grid grid-cols-3 gap-3 @xl:grid-cols-4 @2xl:grid-cols-5">
          {accessories.map((piece) => (
            <li key={piece.id} className="flex flex-col gap-2">
              <FramedImage src={piece.photo} framing={piece.framing} alt={piece.name} className="aspect-square rounded-xl border border-line" />
              <span className="text-xs leading-snug text-ink-muted">{piece.name}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Perfumes */}
      <section className="flex flex-col gap-4">
        <SectionTitle>Perfumes que tenho</SectionTitle>
        <ul className="grid grid-cols-2 gap-3 @xl:grid-cols-4">
          {perfumes.map((p) => (
            <li key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
              <FramedImage src={p.photo} framing={p.framing} alt={`${p.name}, ${p.brand}`} className="aspect-[4/5]" />
              <div className="p-3">
                <p className="text-sm leading-snug font-medium">{p.name}</p>
                <p className="text-xs text-ink-muted">{p.brand}</p>
                {(p.family || p.concentration) && (
                  <p className="mt-1 text-xs text-ink-muted">
                    {[familyLabel(p.family), concentrationLabel(p.concentration)].filter(Boolean).join(' · ')}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* BYOS */}
      <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 md:p-6">
        <div>
          <p className="text-xs font-medium tracking-wide text-ink-muted uppercase">Projeto pessoal</p>
          <SectionTitle>BYOS — Build Your Own Style</SectionTitle>
          <p className="mt-1 text-sm text-ink-muted">Looks, peças, acessórios e perfumes desta seção vêm dele.</p>
        </div>
        <ul className="grid gap-2 text-sm @xl:grid-cols-2">
          {byosFeatures.map((f) => (
            <li key={f} className="flex gap-2">
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
              {f}
            </li>
          ))}
        </ul>
      </section>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="sheet">
          {selected && <LookDetails look={selected} onClose={() => setSelected(null)} />}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function lookMeta(look: Look) {
  return [look.style && styleLabel[look.style], look.occasion && occasionLabel[look.occasion]].filter(Boolean).join(' · ')
}

function LookCard({ look, onOpen }: { look: Look; onOpen: () => void }) {
  const pieces = lookPieces(look)
  const shown = pieces.slice(0, 4)
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface text-left transition-colors duration-150 hover:border-line-strong"
    >
      {/* Colagem com as peças, como no BYOS. */}
      <span aria-hidden className="grid aspect-square grid-cols-2 gap-px bg-line">
        {shown.map((p) => (
          <FramedImage key={p.id} src={p.photo} framing={p.framing} className="size-full" />
        ))}
        {Array.from({ length: 4 - shown.length }, (_, i) => (
          <span key={i} className="bg-surface-2" />
        ))}
      </span>
      <span className="flex flex-col gap-1 p-3">
        <span className="font-medium leading-snug group-hover:underline">{look.name}</span>
        <span className="text-xs text-ink-muted">{lookMeta(look)}</span>
        <span className="text-xs text-ink-muted">
          {plural(pieces.length, 'peça', 'peças')}
          {look.wears > 0 && ` · usado ${look.wears === 1 ? '1 vez' : `${look.wears} vezes`}`}
        </span>
      </span>
    </button>
  )
}

function LookDetails({ look, onClose }: { look: Look; onClose: () => void }) {
  const pieces = lookPieces(look)
  return (
    <div className="flex flex-col gap-6 p-6 md:p-8">
      <div>
        <p className="text-sm text-ink-muted">{lookMeta(look)}</p>
        <DialogTitle asChild>
          <h3 className="mt-1 text-2xl md:text-3xl">
            {look.name}
          </h3>
        </DialogTitle>
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          {look.rating === 'Like' && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 font-medium text-accent-ink">
              <Heart aria-hidden className="size-4 fill-current" /> Gostei
            </span>
          )}
          {look.rating === 'Dislike' && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1 font-medium">
              <ThumbsDown aria-hidden className="size-4" /> Não gostei
            </span>
          )}
          {look.perfume && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1">
              <Droplets aria-hidden className="size-4" /> {look.perfume.name} · {look.perfume.brand}
            </span>
          )}
          {look.wears > 0 && (
            <span className="inline-flex items-center rounded-full bg-surface-2 px-3 py-1">
              Usado {look.wears === 1 ? '1 vez' : `${look.wears} vezes`}
            </span>
          )}
        </div>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {pieces.map((p) => (
          <li key={p.id} className="flex flex-col gap-2">
            <FramedImage src={p.photo} framing={p.framing} alt={p.name} className="aspect-[4/5] rounded-xl border border-line" />
            <span className="text-sm leading-snug font-medium">{p.name}</span>
            <span className="-mt-1 text-xs text-ink-muted">
              {categoryLabel[p.category]} · {colorLabel(p)}
            </span>
          </li>
        ))}
      </ul>

      <Button variant="outline" className="self-start" type="button" onClick={onClose}>
        Fechar
      </Button>
    </div>
  )
}
