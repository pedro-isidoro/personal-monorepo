import { BookOpen, Star } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Navigate } from 'react-router'
import { routes } from '../../app/routes'
import { usePanelPath } from '../../app/usePanelPath'
import { useLocale } from '@personal/shared/hooks/use-locale'
import { useHobbies, useT } from '../../i18n'
import { syncedAt } from '../../lib/activity'
import type { Book, BookGenre } from '../../data/types'
import {
  books,
  finishedLabel,
  lastFinished,
  ratingLabel,
  seriesLabel,
  shelfState,
  statusLabel,
  type ShelfState,
} from '../../lib/books'
import { matchesQuery } from '../../lib/text'
import { Button } from '@personal/shared/components/button'
import { EmptyState, ResultCount, SearchField, SelectField } from '../ui/Controls'
import { Dialog, DialogContent, DialogTitle } from '@personal/shared/components/dialog'
import { PathTabs } from '@personal/shared/components/path-tabs'
import { PanelIntro } from './PanelIntro'

type ShelfFilter = 'todos' | ShelfState
type Sort = 'recentes' | 'titulo' | 'nota'

const shelfOrder: ShelfState[] = ['lido', 'lendo', 'fila', 'pausado', 'abandonado']

const shelfCounts = books.reduce<Record<ShelfState, number>>(
  (acc, b) => {
    acc[shelfState(b)]++
    return acc
  },
  { lido: 0, lendo: 0, fila: 0, pausado: 0, abandonado: 0 },
)

/** Só os gêneros que aparecem na estante (no filtro, em ordem alfabética do rótulo no idioma atual). */
const genresInUse = [...new Set(books.flatMap((b) => b.genres))]

const sorters: Record<Sort, (a: Book, b: Book) => number> = {
  recentes: (a, b) => lastFinished(b) - lastFinished(a) || a.title.localeCompare(b.title, 'pt-BR'),
  titulo: (a, b) => a.title.localeCompare(b.title, 'pt-BR'),
  nota: (a, b) => (b.rating ?? -1) - (a.rating ?? -1) || a.title.localeCompare(b.title, 'pt-BR'),
}

/** Situação no caminho: /leitura/lidos, /leitura/lendo… */
const shelfSlug: Record<ShelfState, string> = {
  lido: 'lidos',
  lendo: 'lendo',
  fila: 'fila',
  pausado: 'pausados',
  abandonado: 'abandonados',
}
const shelfBySlug = new Map(Object.entries(shelfSlug).map(([state, slug]) => [slug, state as ShelfState]))


export function ReadingPanel() {
  const { filter } = usePanelPath()
  const pathShelf = filter ? shelfBySlug.get(filter) : undefined
  const shelf: ShelfFilter = pathShelf ?? 'todos'
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState<'todos' | BookGenre>('todos')
  const [sort, setSort] = useState<Sort>('recentes')
  const [selected, setSelected] = useState<Book | null>(null)
  const t = useT()
  const r = t.reading
  const { locale } = useLocale()
  const { hobbyById } = useHobbies()
  const genres = useMemo(
    () => [...genresInUse].sort((a, b) => r.genreNames[a].localeCompare(r.genreNames[b], locale)),
    [r, locale],
  )

  const visible = useMemo(
    () =>
      books
        .filter(
          (b) =>
            (shelf === 'todos' || shelfState(b) === shelf) &&
            (genre === 'todos' || b.genres.includes(genre)) &&
            matchesQuery(query, b.title, b.author, b.series),
        )
        .sort(sorters[sort]),
    [query, shelf, genre, sort],
  )

  // Filtro desconhecido no endereço (/leitura/xyz): volta para a gaveta sem filtro.
  if (filter && !pathShelf) return <Navigate to={routes.panel('leitura')} replace />

  return (
    <div className="@container flex flex-col gap-8">
      <PanelIntro
        hobby={hobbyById.leitura}
        aside={
          <dl className="mt-2 grid grid-cols-3 gap-3">
            {(['lido', 'lendo', 'fila'] as const).map((s) => (
              <div key={s} className="rounded-2xl border border-line bg-surface p-3">
                <dt className="text-xs text-ink-muted">{r.shelfStates[s]}</dt>
                <dd className="font-display text-2xl font-semibold tabular-nums">{shelfCounts[s]}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <section aria-label={r.shelf} className="flex flex-col gap-5">
        <PathTabs<ShelfFilter>
          gutter={5}
          label={r.shelfTabs}
          value={shelf}
          to={(s) => routes.panel('leitura', s === 'todos' ? undefined : shelfSlug[s])}
          options={[
            { value: 'todos', label: r.all, count: books.length },
            ...shelfOrder.filter((s) => shelfCounts[s] > 0).map((s) => ({ value: s, label: r.shelfStates[s], count: shelfCounts[s] })),
          ]}
        />
        <div className="grid gap-4 @2xl:grid-cols-[minmax(0,1fr)_auto_auto] @2xl:items-end">
          <SearchField label={r.search} value={query} onChange={setQuery} hint={r.searchHint} />
          <SelectField<'todos' | BookGenre>
            label={r.genre}
            value={genre}
            onChange={setGenre}
            options={[{ value: 'todos', label: r.all }, ...genres.map((g) => ({ value: g, label: r.genreNames[g] }))]}
          />
          <SelectField<Sort>
            label={t.sort}
            value={sort}
            onChange={setSort}
            options={[
              { value: 'recentes', label: r.sorts.recentes },
              { value: 'titulo', label: r.sorts.titulo },
              { value: 'nota', label: r.sorts.nota },
            ]}
          />
        </div>

        <ResultCount>{r.count(visible.length)}</ResultCount>

        {visible.length === 0 ? (
          <EmptyState title={r.emptyTitle}>{r.emptyText}</EmptyState>
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-6 @md:grid-cols-3 @2xl:grid-cols-4">
            {visible.map((book) => (
              <li key={book.id}>
                <BookCard book={book} onOpen={() => setSelected(book)} />
              </li>
            ))}
          </ul>
        )}

        <p className="text-xs text-ink-muted">{r.footnote(syncedAt('byol', undefined, locale))}</p>
      </section>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="sheet">
          {selected && <BookDetails book={selected} onClose={() => setSelected(null)} />}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function Cover({ book, className }: { book: Book; className: string }) {
  if (!book.cover) {
    return (
      <span className={`flex items-center justify-center bg-surface-2 text-ink-muted ${className}`}>
        <BookOpen aria-hidden className="size-6" />
      </span>
    )
  }
  return <img src={book.cover} alt="" loading="lazy" decoding="async" className={`object-cover ${className}`} />
}

function BookCard({ book, onOpen }: { book: Book; onOpen: () => void }) {
  const state = shelfState(book)
  const { reading: r } = useT()
  const { locale } = useLocale()
  return (
    <button type="button" onClick={onOpen} className="group flex w-full flex-col gap-2 text-left">
      <span className="relative block overflow-hidden rounded-xl border border-line bg-surface-2">
        <Cover book={book} className="aspect-[2/3] w-full transition-transform duration-300 group-hover:scale-[1.03]" />
        {state !== 'lido' && (
          <span className="absolute top-2 left-2 rounded-full bg-surface/95 px-2 py-0.5 text-xs font-medium text-ink">
            {r.shelfBadges[state]}
          </span>
        )}
      </span>
      <span className="text-sm leading-snug font-medium text-pretty group-hover:underline">{book.title}</span>
      <span className="-mt-1 flex items-center justify-between gap-2 text-xs text-ink-muted">
        <span className="truncate">{book.author}</span>
        {book.rating !== undefined && (
          <span className="inline-flex shrink-0 items-center gap-0.5 tabular-nums">
            <Star aria-hidden className="size-3 fill-current" />
            {ratingLabel(book.rating, locale)}
            <span className="sr-only">{r.outOf5}</span>
          </span>
        )}
      </span>
    </button>
  )
}

function BookDetails({ book, onClose }: { book: Book; onClose: () => void }) {
  const t = useT()
  const r = t.reading
  const { locale } = useLocale()
  const series = seriesLabel(book, r.volume)
  return (
    <div className="flex flex-col gap-6 p-6 md:p-8">
      <div className="flex gap-5">
        <Cover book={book} className="aspect-[2/3] w-24 shrink-0 rounded-lg border border-line md:w-32" />
        <div className="min-w-0">
          {series && <p className="text-sm text-ink-muted">{series}</p>}
          <DialogTitle asChild>
            <h3 className="mt-1 text-xl md:text-2xl">
              {book.title}
            </h3>
          </DialogTitle>
          {book.author && <p className="mt-1">{book.author}</p>}
          {book.rating !== undefined && (
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent-ink">
              <Star aria-hidden className="size-4 fill-current" />
              {r.myRating(ratingLabel(book.rating, locale))}
            </p>
          )}
        </div>
      </div>

      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
        {book.publisher && (
          <>
            <dt className="text-ink-muted">{r.publisher}</dt>
            <dd>{book.publisher}</dd>
          </>
        )}
        {book.pages && (
          <>
            <dt className="text-ink-muted">{r.pages}</dt>
            <dd className="tabular-nums">{book.pages}</dd>
          </>
        )}
        {book.genres.length > 0 && (
          <>
            <dt className="text-ink-muted">{r.genres}</dt>
            <dd>{book.genres.map((g) => r.genreNames[g]).join(', ')}</dd>
          </>
        )}
      </dl>

      <div>
        <p className="text-sm font-medium">{r.readings}</p>
        <ul className="mt-2 divide-y divide-line rounded-2xl border border-line bg-bg">
          {book.formats.map((f, i) => (
            <li key={i} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
              <span>{r.formats[f.format]}</span>
              <span className="text-ink-muted">
                {statusLabel(f.status, f.format, r)}
                {f.status === 'Read' && finishedLabel(f.finishedMonth, f.finishedYear, r.months)
                  ? ` · ${finishedLabel(f.finishedMonth, f.finishedYear, r.months)}`
                  : ''}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <Button variant="outline" className="self-start" type="button" onClick={onClose}>
        {t.close}
      </Button>
    </div>
  )
}
