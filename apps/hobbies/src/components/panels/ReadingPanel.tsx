import { BookOpen, Star } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Navigate } from 'react-router'
import { routes } from '../../app/routes'
import { usePanelPath } from '../../app/usePanelPath'
import { hobbyById } from '../../data/hobbies'
import { site } from '../../data/site'
import type { Book, BookGenre } from '../../data/types'
import {
  books,
  finishedLabel,
  formatLabel,
  genreLabel,
  lastFinished,
  ratingLabel,
  seriesLabel,
  shelfState,
  shelfStateBadge,
  shelfStateLabel,
  statusLabel,
  type ShelfState,
} from '../../lib/books'
import { matchesQuery, plural } from '../../lib/text'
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

/** Só os gêneros que aparecem na estante, em ordem alfabética do rótulo. */
const genresInUse = [...new Set(books.flatMap((b) => b.genres))].sort((a, b) =>
  genreLabel[a].localeCompare(genreLabel[b], 'pt-BR'),
)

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

const exportedAt = new Date(`${site.booksExportedAt}T12:00:00`).toLocaleDateString('pt-BR')

export function ReadingPanel() {
  const { filter } = usePanelPath()
  const pathShelf = filter ? shelfBySlug.get(filter) : undefined
  const shelf: ShelfFilter = pathShelf ?? 'todos'
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState<'todos' | BookGenre>('todos')
  const [sort, setSort] = useState<Sort>('recentes')
  const [selected, setSelected] = useState<Book | null>(null)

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
                <dt className="text-xs text-ink-muted">{shelfStateLabel[s]}</dt>
                <dd className="font-display text-2xl font-semibold tabular-nums">{shelfCounts[s]}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <section aria-label="Estante" className="flex flex-col gap-5">
        <PathTabs<ShelfFilter>
          gutter={5}
          label="Situação"
          value={shelf}
          to={(s) => routes.panel('leitura', s === 'todos' ? undefined : shelfSlug[s])}
          options={[
            { value: 'todos', label: 'Todos', count: books.length },
            ...shelfOrder.filter((s) => shelfCounts[s] > 0).map((s) => ({ value: s, label: shelfStateLabel[s], count: shelfCounts[s] })),
          ]}
        />
        <div className="grid gap-4 @2xl:grid-cols-[minmax(0,1fr)_auto_auto] @2xl:items-end">
          <SearchField label="Buscar livro" value={query} onChange={setQuery} hint="Título, autor ou série" />
          <SelectField<'todos' | BookGenre>
            label="Gênero"
            value={genre}
            onChange={setGenre}
            options={[{ value: 'todos', label: 'Todos' }, ...genresInUse.map((g) => ({ value: g, label: genreLabel[g] }))]}
          />
          <SelectField<Sort>
            label="Ordenar"
            value={sort}
            onChange={setSort}
            options={[
              { value: 'recentes', label: 'Lidos mais recentes' },
              { value: 'titulo', label: 'Título (A–Z)' },
              { value: 'nota', label: 'Minha nota' },
            ]}
          />
        </div>

        <ResultCount>{plural(visible.length, 'livro', 'livros')}</ResultCount>

        {visible.length === 0 ? (
          <EmptyState title="Nenhum livro encontrado">Tente outro termo, gênero ou situação.</EmptyState>
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-6 @md:grid-cols-3 @2xl:grid-cols-4">
            {visible.map((book) => (
              <li key={book.id}>
                <BookCard book={book} onOpen={() => setSelected(book)} />
              </li>
            ))}
          </ul>
        )}

        <p className="text-xs text-ink-muted">Dados exportados do BYOL em {exportedAt}. Mangás e webtoons ficam fora desta estante.</p>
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
  return (
    <button type="button" onClick={onOpen} className="group flex w-full flex-col gap-2 text-left">
      <span className="relative block overflow-hidden rounded-xl border border-line bg-surface-2">
        <Cover book={book} className="aspect-[2/3] w-full transition-transform duration-300 group-hover:scale-[1.03]" />
        {state !== 'lido' && (
          <span className="absolute top-2 left-2 rounded-full bg-surface/95 px-2 py-0.5 text-xs font-medium text-ink">
            {shelfStateBadge[state]}
          </span>
        )}
      </span>
      <span className="text-sm leading-snug font-medium text-pretty group-hover:underline">{book.title}</span>
      <span className="-mt-1 flex items-center justify-between gap-2 text-xs text-ink-muted">
        <span className="truncate">{book.author}</span>
        {book.rating !== undefined && (
          <span className="inline-flex shrink-0 items-center gap-0.5 tabular-nums">
            <Star aria-hidden className="size-3 fill-current" />
            {ratingLabel(book.rating)}
            <span className="sr-only">de 5</span>
          </span>
        )}
      </span>
    </button>
  )
}

function BookDetails({ book, onClose }: { book: Book; onClose: () => void }) {
  const series = seriesLabel(book)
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
              Minha nota: {ratingLabel(book.rating)} de 5
            </p>
          )}
        </div>
      </div>

      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
        {book.publisher && (
          <>
            <dt className="text-ink-muted">Editora</dt>
            <dd>{book.publisher}</dd>
          </>
        )}
        {book.pages && (
          <>
            <dt className="text-ink-muted">Páginas</dt>
            <dd className="tabular-nums">{book.pages}</dd>
          </>
        )}
        {book.genres.length > 0 && (
          <>
            <dt className="text-ink-muted">Gêneros</dt>
            <dd>{book.genres.map((g) => genreLabel[g]).join(', ')}</dd>
          </>
        )}
      </dl>

      <div>
        <p className="text-sm font-medium">Leituras</p>
        <ul className="mt-2 divide-y divide-line rounded-2xl border border-line bg-bg">
          {book.formats.map((f, i) => (
            <li key={i} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
              <span>{formatLabel[f.format]}</span>
              <span className="text-ink-muted">
                {statusLabel(f.status, f.format)}
                {f.status === 'Read' && finishedLabel(f.finishedMonth, f.finishedYear)
                  ? ` · ${finishedLabel(f.finishedMonth, f.finishedYear)}`
                  : ''}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <Button variant="outline" className="self-start" type="button" onClick={onClose}>
        Fechar
      </Button>
    </div>
  )
}
