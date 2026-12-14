import { ExternalLink } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Navigate } from 'react-router'
import { routes } from '../../app/routes'
import { usePanelPath } from '../../app/usePanelPath'
import type { ScreenItem, ScreenKind } from '../../data/types'
import { useHobbies, useT } from '../../i18n'
import { countByKind, screenItems, tmdbUrl } from '../../lib/screen'
import { matchesQuery } from '../../lib/text'
import { Button } from '@personal/shared/components/button'
import { EmptyState, ResultCount, SearchField, SelectField } from '../ui/Controls'
import { Dialog, DialogContent, DialogTitle } from '@personal/shared/components/dialog'
import { PathTabs } from '@personal/shared/components/path-tabs'
import { LetterboxdSection } from './LetterboxdSection'
import { PanelIntro } from './PanelIntro'

type KindFilter = 'todos' | ScreenKind
type Sort = 'lista' | 'recentes' | 'antigos' | 'az'

const kindOrder: Record<ScreenKind, number> = { filme: 0, animacao: 1, serie: 2 }

const sorters: Record<Sort, (a: ScreenItem, b: ScreenItem) => number> = {
  lista: (a, b) => kindOrder[a.kind] - kindOrder[b.kind] || a.listOrder - b.listOrder,
  recentes: (a, b) => b.year - a.year || a.title.localeCompare(b.title, 'pt-BR'),
  antigos: (a, b) => a.year - b.year || a.title.localeCompare(b.title, 'pt-BR'),
  az: (a, b) => a.title.localeCompare(b.title, 'pt-BR'),
}

const counts = countByKind(screenItems)

/** Tipo no caminho: /cinema/filmes, /cinema/animacoes, /cinema/series. */
const kindSlug: Record<ScreenKind, string> = { filme: 'filmes', animacao: 'animacoes', serie: 'series' }
const kindBySlug = new Map(Object.entries(kindSlug).map(([kind, slug]) => [slug, kind as ScreenKind]))

/** Arquivo: as listas antigas do TMDB, com busca, filtro e ordenação. */
function TmdbArchive() {
  const { filter } = usePanelPath()
  const pathKind = filter ? kindBySlug.get(filter) : undefined
  const kind: KindFilter = pathKind ?? 'todos'
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<Sort>('lista')
  const [selected, setSelected] = useState<ScreenItem | null>(null)
  const t = useT()
  const c = t.cinema

  const visible = useMemo(
    () =>
      screenItems
        .filter((i) => (kind === 'todos' || i.kind === kind) && matchesQuery(query, i.title, i.director, String(i.year)))
        .sort(sorters[sort]),
    [query, kind, sort],
  )

  // Filtro desconhecido no endereço (/cinema/xyz): volta para a gaveta sem filtro.
  if (filter && !pathKind) return <Navigate to={routes.panel('cinema')} replace />

  return (
    <section aria-labelledby="tmdb-archive-title" className="flex flex-col gap-5">
        <div>
          <h3 id="tmdb-archive-title" className="text-lg md:text-xl">{c.archiveTitle}</h3>
          <p className="mt-1 text-sm text-ink-muted">{c.archiveText}</p>
        </div>
        <PathTabs<KindFilter>
          gutter={5}
          label={c.kindTabs}
          value={kind}
          to={(k) => routes.panel('cinema', k === 'todos' ? undefined : kindSlug[k])}
          options={[
            { value: 'todos', label: c.all, count: screenItems.length },
            ...(['filme', 'animacao', 'serie'] as const).map((k) => ({ value: k, label: c.kindsPlural[k], count: counts[k] })),
          ]}
        />
        <div className="flex flex-col gap-4 @2xl:flex-row @2xl:items-end">
          <SearchField label={c.search} value={query} onChange={setQuery} hint={c.searchHint} />
          <SelectField<Sort>
            label={t.sort}
            value={sort}
            onChange={setSort}
            options={[
              { value: 'lista', label: c.sorts.lista },
              { value: 'recentes', label: c.sorts.recentes },
              { value: 'antigos', label: c.sorts.antigos },
              { value: 'az', label: c.sorts.az },
            ]}
          />
        </div>

        <ResultCount>{c.count(visible.length)}</ResultCount>

        {visible.length === 0 ? (
          <EmptyState title={c.emptyTitle}>
            {c.emptyBefore}
            <strong>{c.all}</strong>
            {c.emptyAfter}
          </EmptyState>
        ) : (
          <ul className="grid grid-cols-1 gap-3 @md:grid-cols-2 @2xl:grid-cols-3">
            {visible.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="group flex h-full w-full flex-col items-start gap-3 rounded-2xl border border-line bg-surface p-4 text-left transition-colors duration-150 hover:border-line-strong hover:bg-surface-2"
                >
                  <span className="flex w-full items-center justify-between gap-2 text-xs text-ink-muted">
                    <span>{c.kinds[item.kind]}</span>
                    <span className="tabular-nums">{item.year}</span>
                  </span>
                  <span className="font-display text-base leading-snug font-medium text-pretty">{item.title}</span>
                  {item.note && <span className="text-xs text-accent-ink">{c.withNote}</span>}
                </button>
              </li>
            ))}
          </ul>
        )}

        <p className="text-xs text-ink-muted">{c.footnote}</p>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="sheet">
          {selected && <ScreenDetails item={selected} onClose={() => setSelected(null)} />}
        </DialogContent>
      </Dialog>
    </section>
  )
}

export function CinemaPanel() {
  const { hobbyById } = useHobbies()
  return (
    <div className="@container flex flex-col gap-10">
      <PanelIntro hobby={hobbyById.cinema} />
      <LetterboxdSection />
      <TmdbArchive />
    </div>
  )
}

function ScreenDetails({ item, onClose }: { item: ScreenItem; onClose: () => void }) {
  const t = useT()
  const c = t.cinema
  return (
    <div className="flex flex-col gap-6 p-6 md:p-8">
      <div>
        <p className="text-sm text-ink-muted">
          {c.kinds[item.kind]} · <span className="tabular-nums">{item.year}</span>
        </p>
        <DialogTitle asChild>
          <h3 className="mt-1 text-2xl md:text-3xl">
            {item.title}
          </h3>
        </DialogTitle>
      </div>

      {(item.director || item.genres?.length) && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
          {item.director && (
            <>
              <dt className="text-ink-muted">{item.kind === 'serie' ? c.creator : c.director}</dt>
              <dd>{item.director}</dd>
            </>
          )}
          {item.genres?.length ? (
            <>
              <dt className="text-ink-muted">{c.genres}</dt>
              <dd>{item.genres.join(', ')}</dd>
            </>
          ) : null}
        </dl>
      )}

      <div className="rounded-2xl border border-line bg-bg p-4">
        <p className="text-sm font-medium">{c.myTake}</p>
        <p className={`mt-1 ${item.note ? '' : 'text-sm text-ink-muted'}`}>
          {item.note ?? c.noTake}
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <a href={tmdbUrl(item)} target="_blank" rel="noreferrer">
            {c.openTmdb}
            <ExternalLink aria-hidden className="size-4" />
            <span className="sr-only">{t.newTab}</span>
          </a>
        </Button>
        <Button variant="outline" type="button" onClick={onClose}>
          {t.close}
        </Button>
      </div>
    </div>
  )
}
