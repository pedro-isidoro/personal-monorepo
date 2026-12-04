import { ExternalLink, Heart, MessageSquareText, Repeat2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { diary, favoriteFilms, letterboxd } from '../../data/letterboxd'
import type { DiaryEntry } from '../../data/types'
import { syncedAt } from '../../lib/activity'
import { plural } from '../../lib/text'
import { Button } from '@personal/shared/components/button'
import { ChipGroup, ResultCount } from '../ui/Controls'
import { Dialog, DialogContent, DialogTitle } from '@personal/shared/components/dialog'

type DiaryFilter = 'todos' | 'resenhas' | 'favoritos' | 'revistos'

const dateFormat = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const formatDate = (iso: string) => dateFormat.format(new Date(`${iso}T00:00:00Z`)).replace(/\./g, '')

const updatedAt = new Date(`${letterboxd.updatedAt}T12:00:00`).toLocaleDateString('pt-BR')
const diarySyncedAt = syncedAt('letterboxd')
const reviews = diary.filter((d) => d.review)
const rated = diary.filter((d) => d.rating !== undefined)
const average = rated.reduce((sum, d) => sum + (d.rating ?? 0), 0) / (rated.length || 1)

const filters: Record<DiaryFilter, (d: DiaryEntry) => boolean> = {
  todos: () => true,
  resenhas: (d) => d.review !== undefined,
  favoritos: (d) => (d.rating ?? 0) >= 4,
  revistos: (d) => d.rewatch,
}

/** Estrelas em texto (★ e ½), com leitura acessível "3,5 de 5". */
export function Stars({ rating, className = '' }: { rating: number; className?: string }) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  return (
    <span className={`tracking-tight text-accent-ink ${className}`}>
      <span aria-hidden>
        {'★'.repeat(full)}
        {half ? '½' : ''}
      </span>
      <span className="sr-only">{rating.toLocaleString('pt-BR')} de 5 estrelas</span>
    </span>
  )
}

export function LetterboxdSection() {
  const [filter, setFilter] = useState<DiaryFilter>('todos')
  const [selected, setSelected] = useState<DiaryEntry | null>(null)
  const visible = useMemo(() => diary.filter(filters[filter]), [filter])

  return (
    <>
      {/* Perfil */}
      <section aria-labelledby="lbx-title" className="flex flex-col gap-5 rounded-3xl border border-line bg-surface p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wide text-ink-muted uppercase">Letterboxd</p>
            <h3 id="lbx-title" className="mt-1 text-xl md:text-2xl">
              @{letterboxd.user}
            </h3>
            <p className="text-sm text-ink-muted">“{letterboxd.bio}”</p>
          </div>
          <Button asChild variant="outline">
            <a href={letterboxd.url} target="_blank" rel="noreferrer">
              Ver perfil no Letterboxd
              <ExternalLink aria-hidden className="size-4" />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </Button>
        </div>
        <dl className="grid grid-cols-2 gap-3 @xl:grid-cols-4">
          {letterboxd.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse rounded-2xl bg-bg p-3">
              <dt className="text-xs text-ink-muted">{s.label}</dt>
              <dd className="font-display text-2xl font-semibold tabular-nums md:text-3xl">{s.value.toLocaleString('pt-BR')}</dd>
            </div>
          ))}
        </dl>
        <p className="text-xs text-ink-muted">Números do perfil em {updatedAt}.</p>
      </section>

      {/* Favoritos */}
      <section aria-labelledby="fav-title" className="flex flex-col gap-4">
        <h3 id="fav-title" className="text-lg md:text-xl">
          Filmes favoritos
        </h3>
        <ul className="grid grid-cols-4 gap-3">
          {favoriteFilms.map((f) => (
            <li key={f.title} className="flex flex-col gap-2">
              <img
                src={f.poster}
                alt={`Pôster de ${f.title}`}
                loading="lazy"
                className="aspect-[2/3] w-full rounded-xl border border-line object-cover"
              />
              <span className="hidden text-sm leading-snug font-medium @md:block">{f.title}</span>
              <span className="-mt-1 hidden text-xs text-ink-muted tabular-nums @md:block">{f.year}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Últimas resenhas */}
      {reviews.length > 0 && (
        <section aria-labelledby="reviews-title" className="flex flex-col gap-4">
          <h3 id="reviews-title" className="text-lg md:text-xl">
            Últimas resenhas
          </h3>
          <ul className="grid gap-3 @2xl:grid-cols-3">
            {reviews.slice(0, 3).map((entry) => (
              <li key={entry.guid}>
                <button
                  type="button"
                  onClick={() => setSelected(entry)}
                  className="flex h-full w-full gap-3 rounded-2xl border border-line bg-surface p-3 text-left transition-colors duration-150 hover:border-line-strong"
                >
                  {entry.poster && (
                    <img src={entry.poster} alt="" loading="lazy" className="aspect-[2/3] w-14 shrink-0 rounded-md object-cover" />
                  )}
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="text-sm leading-snug font-medium">
                      {entry.title} <span className="text-ink-muted tabular-nums">{entry.year}</span>
                    </span>
                    {entry.rating !== undefined && <Stars rating={entry.rating} className="text-sm" />}
                    <span className="line-clamp-3 text-sm text-ink-muted">
                      {entry.spoilers ? 'Contém spoilers: abra para ler.' : entry.review?.join(' ')}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Diário recente */}
      <section aria-labelledby="diary-title" className="flex flex-col gap-4">
        <div>
          <h3 id="diary-title" className="text-lg md:text-xl">
            Diário recente
          </h3>
          <p className="mt-1 text-sm text-ink-muted">
            As últimas {diary.length} entradas, de {formatDate(diary[diary.length - 1].watched)} a {formatDate(diary[0].watched)}. Nota média:{' '}
            {average.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} de 5. Diário atualizado em {diarySyncedAt}.
          </p>
        </div>
        <ChipGroup<DiaryFilter>
          label="Filtrar diário"
          hideLabel
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'todos', label: 'Tudo', count: diary.length },
            { value: 'resenhas', label: 'Com resenha', count: reviews.length },
            { value: 'favoritos', label: 'Nota 4 ou mais', count: diary.filter(filters.favoritos).length },
            { value: 'revistos', label: 'Revistos', count: diary.filter(filters.revistos).length },
          ]}
        />
        <ResultCount>{plural(visible.length, 'filme', 'filmes')}</ResultCount>
        <ul className="grid grid-cols-3 gap-x-3 gap-y-5 @md:grid-cols-4 @2xl:grid-cols-5">
          {visible.map((entry) => (
            <li key={entry.guid}>
              <DiaryCard entry={entry} onOpen={() => setSelected(entry)} />
            </li>
          ))}
        </ul>
      </section>

      {/* Listas */}
      <section aria-labelledby="lists-title" className="flex flex-col gap-4">
        <h3 id="lists-title" className="text-lg md:text-xl">
          Minhas listas no Letterboxd
        </h3>
        <ul className="grid gap-3 @md:grid-cols-2">
          {letterboxd.lists.map((l) => (
            <li key={l.url}>
              <a
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3 transition-colors duration-150 hover:border-line-strong"
              >
                <span>
                  <span className="block font-medium">{l.title}</span>
                  <span className="text-sm text-ink-muted">{plural(l.count, 'filme', 'filmes')}</span>
                </span>
                <ExternalLink aria-hidden className="size-4 text-ink-muted" />
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="sheet">
          {selected && <DiaryDetails key={selected.guid} entry={selected} onClose={() => setSelected(null)} />}
        </DialogContent>
      </Dialog>
    </>
  )
}

function DiaryCard({ entry, onOpen }: { entry: DiaryEntry; onOpen: () => void }) {
  return (
    <button type="button" onClick={onOpen} className="group flex w-full flex-col gap-1.5 text-left">
      <span className="relative block overflow-hidden rounded-lg border border-line bg-surface-2">
        {entry.poster && (
          <img
            src={entry.poster}
            alt=""
            loading="lazy"
            decoding="async"
            className="aspect-[2/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
      </span>
      <span className="line-clamp-2 text-sm leading-snug font-medium group-hover:underline">{entry.title}</span>
      <span className="flex items-center gap-1.5 text-xs text-ink-muted">
        {entry.rating !== undefined && <Stars rating={entry.rating} />}
        {entry.liked && (
          <><Heart aria-hidden className="size-3 fill-current" /><span className="sr-only">Curti</span></>
        )}
        {entry.rewatch && (
          <><Repeat2 aria-hidden className="size-3.5" /><span className="sr-only">Revisto</span></>
        )}
        {entry.review && (
          <><MessageSquareText aria-hidden className="size-3.5" /><span className="sr-only">Com resenha</span></>
        )}
      </span>
    </button>
  )
}

function DiaryDetails({ entry, onClose }: { entry: DiaryEntry; onClose: () => void }) {
  const [showSpoilers, setShowSpoilers] = useState(false)
  return (
    <div className="flex flex-col gap-6 p-6 md:p-8">
      <div className="flex gap-5">
        {entry.poster && (
          <img src={entry.poster} alt="" className="aspect-[2/3] w-24 shrink-0 rounded-lg border border-line object-cover md:w-32" />
        )}
        <div className="min-w-0">
          <p className="text-sm text-ink-muted">Assistido em {formatDate(entry.watched)}</p>
          <DialogTitle asChild>
            <h3 className="mt-1 text-xl md:text-2xl">
              {entry.title} <span className="text-ink-muted tabular-nums">{entry.year}</span>
            </h3>
          </DialogTitle>
          {entry.rating !== undefined && <Stars rating={entry.rating} className="mt-2 block text-xl" />}
          <div className="mt-3 flex flex-wrap gap-2 text-sm">
            {entry.liked && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 font-medium text-accent-ink">
                <Heart aria-hidden className="size-4 fill-current" /> Curti
              </span>
            )}
            {entry.rewatch && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1">
                <Repeat2 aria-hidden className="size-4" /> Revisto
              </span>
            )}
          </div>
        </div>
      </div>

      {entry.review && (
        <div className="rounded-2xl border border-line bg-bg p-4">
          <p className="text-sm font-medium">Minha resenha</p>
          {entry.spoilers && !showSpoilers ? (
            <div className="mt-2 flex flex-col items-start gap-2">
              <p className="text-sm text-ink-muted">Esta resenha pode conter spoilers.</p>
              <Button variant="outline" type="button" onClick={() => setShowSpoilers(true)}>
                Mostrar resenha
              </Button>
            </div>
          ) : (
            <div className="mt-2 flex flex-col gap-2">
              {entry.review.map((p, i) => (
                <p key={i} className="whitespace-pre-line text-pretty">
                  {p}
                </p>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <a href={entry.link} target="_blank" rel="noreferrer">
            Ver no Letterboxd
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
