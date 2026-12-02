import { ExternalLink } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Navigate } from 'react-router'
import { routes } from '../../app/routes'
import { usePanelPath } from '../../app/usePanelPath'
import { hobbyById } from '../../data/hobbies'
import type { ScreenItem, ScreenKind } from '../../data/types'
import { countByKind, kindLabel, kindPlural, screenItems, tmdbUrl } from '../../lib/screen'
import { matchesQuery, plural } from '../../lib/text'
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
          <h3 id="tmdb-archive-title" className="text-lg md:text-xl">Arquivo: minhas listas no TMDB</h3>
          <p className="mt-1 text-sm text-ink-muted">Os filmes, animações e séries que eu listava antes de usar o Letterboxd.</p>
        </div>
        <PathTabs<KindFilter>
          gutter={5}
          label="Tipo"
          value={kind}
          to={(k) => routes.panel('cinema', k === 'todos' ? undefined : kindSlug[k])}
          options={[
            { value: 'todos', label: 'Tudo', count: screenItems.length },
            ...(['filme', 'animacao', 'serie'] as const).map((k) => ({ value: k, label: kindPlural[k], count: counts[k] })),
          ]}
        />
        <div className="flex flex-col gap-4 @2xl:flex-row @2xl:items-end">
          <SearchField label="Buscar título" value={query} onChange={setQuery} hint="Ex.: Matrix, 1999" />
          <SelectField<Sort>
            label="Ordenar"
            value={sort}
            onChange={setSort}
            options={[
              { value: 'lista', label: 'Ordem das listas' },
              { value: 'recentes', label: 'Mais recentes' },
              { value: 'antigos', label: 'Mais antigos' },
              { value: 'az', label: 'Título (A–Z)' },
            ]}
          />
        </div>

        <ResultCount>{plural(visible.length, 'título', 'títulos')}</ResultCount>

        {visible.length === 0 ? (
          <EmptyState title="Nenhum título encontrado">
            Tente outro nome ou ano, ou volte para <strong>Tudo</strong>.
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
                    <span>{kindLabel[item.kind]}</span>
                    <span className="tabular-nums">{item.year}</span>
                  </span>
                  <span className="font-display text-base leading-snug font-medium text-pretty">{item.title}</span>
                  {item.note && <span className="text-xs text-accent-ink">Com impressão</span>}
                </button>
              </li>
            ))}
          </ul>
        )}

        <p className="text-xs text-ink-muted">Lista mantida no próprio site. Os links levam à página de cada título no TMDB.</p>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="sheet">
          {selected && <ScreenDetails item={selected} onClose={() => setSelected(null)} />}
        </DialogContent>
      </Dialog>
    </section>
  )
}

export function CinemaPanel() {
  return (
    <div className="@container flex flex-col gap-10">
      <PanelIntro hobby={hobbyById.cinema} />
      <LetterboxdSection />
      <TmdbArchive />
    </div>
  )
}

function ScreenDetails({ item, onClose }: { item: ScreenItem; onClose: () => void }) {
  return (
    <div className="flex flex-col gap-6 p-6 md:p-8">
      <div>
        <p className="text-sm text-ink-muted">
          {kindLabel[item.kind]} · <span className="tabular-nums">{item.year}</span>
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
              <dt className="text-ink-muted">{item.kind === 'serie' ? 'Criação' : 'Direção'}</dt>
              <dd>{item.director}</dd>
            </>
          )}
          {item.genres?.length ? (
            <>
              <dt className="text-ink-muted">Gêneros</dt>
              <dd>{item.genres.join(', ')}</dd>
            </>
          ) : null}
        </dl>
      )}

      <div className="rounded-2xl border border-line bg-bg p-4">
        <p className="text-sm font-medium">Minha impressão</p>
        <p className={`mt-1 ${item.note ? '' : 'text-sm text-ink-muted'}`}>
          {item.note ?? 'Ainda não escrevi uma impressão sobre este título.'}
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <a href={tmdbUrl(item)} target="_blank" rel="noreferrer">
            Ver no TMDB
            <ExternalLink aria-hidden className="size-4" />
            <span className="sr-only">(abre em nova aba)</span>
          </a>
        </Button>
        <Button variant="outline" type="button" onClick={onClose}>
          Fechar
        </Button>
      </div>
    </div>
  )
}
