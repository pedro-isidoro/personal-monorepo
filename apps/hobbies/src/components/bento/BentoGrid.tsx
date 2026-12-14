import { ArrowUpRight, BookOpen } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import type { PanelId } from '../../data/types'
import { useLocale } from '@personal/shared/hooks/use-locale'
import { useHobbies, useT, type LocalizedHobby } from '../../i18n'
import { books, lastFinished, shelfState } from '../../lib/books'
import { diary, letterboxd } from '../../data/letterboxd'
import { lookPieces, looks } from '../../lib/wardrobe'
import { FramedImage } from '../ui/FramedImage'
import { Stars } from '../panels/LetterboxdSection'

type Size = 'big' | 'tall' | 'small'

const sizeClass: Record<Size, string> = {
  big: 'min-h-80 md:col-span-2 md:row-span-2 md:min-h-0',
  tall: 'min-h-80 md:row-span-2 md:min-h-0',
  small: 'min-h-40 md:min-h-0',
}

/* ---------- Dados derivados (contas reais sobre os arquivos locais) ---------- */

const { films: filmsTotal, thisYear: filmsThisYear } = letterboxd.stats
const lastWatched = diary[0]
/** Colagem do bloco de moda: o primeiro look que não é de treino. */
const featuredLook = looks.find((l) => l.occasion !== 'Workout') ?? looks[0]
const featuredPieces = featuredLook ? lookPieces(featuredLook).slice(0, 4) : []

const readBooks = books.filter((b) => shelfState(b) === 'lido')
const recentCovers = [...readBooks]
  .filter((b) => b.cover)
  .sort((a, b) => lastFinished(b) - lastFinished(a))
  .slice(0, 5)
const readingNow = books.find((b) => shelfState(b) === 'lendo')

/* ---------- Blocos ---------- */

interface TileProps {
  size: Size
  label: string
  onOpen: () => void
  className?: string
  children: ReactNode
}

function Tile({ size, label, onOpen, className = '', children }: TileProps) {
  return (
    <li className={`tile-enter ${sizeClass[size]}`}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={label}
        className={`group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-line text-left shadow-[var(--edge)] transition-[transform,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-line-strong ${className}`}
      >
        {children}
        <span
          aria-hidden
          className="absolute top-4 right-4 inline-flex size-9 items-center justify-center rounded-full bg-surface/90 text-ink opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <ArrowUpRight className="size-4" />
        </span>
      </button>
    </li>
  )
}

function PhotoTile({ hobby, children }: { hobby: LocalizedHobby; children?: ReactNode }) {
  return (
    <>
      {hobby.image && (
        <img
          src={hobby.image.src}
          alt=""
          style={{ objectPosition: hobby.image.position }}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      )}
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/0" />
      <span className="relative mt-auto flex flex-col gap-1 p-5 text-white md:p-6">
        <span className="text-xs font-medium tracking-wide text-white/80 tabular-nums">{hobby.number}</span>
        <span className="font-display text-2xl leading-tight font-semibold md:text-3xl">{hobby.title}</span>
        <span className="text-sm text-white/85">{hobby.tagline}</span>
        {children}
      </span>
    </>
  )
}

export function BentoGrid({ onOpen }: { onOpen: (id: PanelId) => void }) {
  const { bento } = useT()
  const { locale } = useLocale()
  const { hobbies, hobbyById } = useHobbies()
  const openLabel = (hobby: LocalizedHobby) => bento.open(hobby.number, hobby.title)

  return (
    <section aria-labelledby="hobbies-title" className="flex flex-col gap-5">
      <h2 id="hobbies-title" className="text-2xl md:text-3xl">
        {bento.heading(hobbies.length)}
      </h2>

      <ul
        className="grid grid-flow-row-dense grid-cols-1 gap-3 md:auto-rows-[11rem] md:grid-cols-2 lg:auto-rows-[11.5rem] lg:grid-cols-4"
      >
        <Tile size="tall" label={openLabel(hobbyById.academia)} onOpen={() => onOpen('academia')} className="bg-black">
          <PhotoTile hobby={hobbyById.academia} />
        </Tile>

        <Tile size="big" label={openLabel(hobbyById.cinema)} onOpen={() => onOpen('cinema')} className="bg-black">
          <PhotoTile hobby={hobbyById.cinema}>
            <span className="mt-2 text-sm text-white/85 tabular-nums">
              {bento.films(filmsTotal.toLocaleString(locale), filmsThisYear)}
            </span>
          </PhotoTile>
        </Tile>

        {lastWatched && (
          <Tile size="small" label={bento.openLastInDiary(lastWatched.title)} onOpen={() => onOpen('cinema')} className="bg-accent-soft">
            <span className="flex h-full items-center gap-4 p-5">
              {lastWatched.poster && (
                <img src={lastWatched.poster} alt="" loading="lazy" className="h-full max-h-32 w-auto shrink-0 rounded-md border border-line object-cover md:max-h-28" />
              )}
              <span className="flex min-w-0 flex-col gap-1">
                <span className="text-xs font-medium tracking-wide text-ink-muted uppercase">{bento.lastInDiary}</span>
                <span className="line-clamp-2 font-display text-lg leading-snug font-semibold">{lastWatched.title}</span>
                {lastWatched.rating !== undefined && <Stars rating={lastWatched.rating} className="text-sm" />}
              </span>
            </span>
          </Tile>
        )}

        {readingNow && (
          <Tile size="small" label={bento.openReadingNow(readingNow.title)} onOpen={() => onOpen('leitura')} className="bg-surface">
            <span className="flex h-full items-center gap-4 p-5">
              {readingNow.cover ? (
                <img src={readingNow.cover} alt="" loading="lazy" className="h-full max-h-32 w-auto shrink-0 rounded-md border border-line object-cover md:max-h-28" />
              ) : (
                <BookOpen aria-hidden className="size-8 text-ink-muted" />
              )}
              <span className="flex min-w-0 flex-col gap-1">
                <span className="text-xs font-medium tracking-wide text-ink-muted uppercase">{bento.readingNow}</span>
                <span className="line-clamp-3 font-display text-lg leading-snug font-semibold">{readingNow.title}</span>
                {readingNow.author && <span className="truncate text-sm text-ink-muted">{readingNow.author}</span>}
              </span>
            </span>
          </Tile>
        )}

        <Tile size="tall" label={openLabel(hobbyById.musica)} onOpen={() => onOpen('musica')} className="bg-black">
          <PhotoTile hobby={hobbyById.musica} />
        </Tile>

        <Tile size="big" label={openLabel(hobbyById.leitura)} onOpen={() => onOpen('leitura')} className="bg-surface">
          <ReadingTile hobby={hobbyById.leitura} />
        </Tile>

        <Tile size="tall" label={openLabel(hobbyById.moda)} onOpen={() => onOpen('moda')} className="bg-surface-2">
          <FashionTile hobby={hobbyById.moda} />
        </Tile>
      </ul>
    </section>
  )
}

function ReadingTile({ hobby }: { hobby: LocalizedHobby }) {
  const { bento } = useT()
  return (
    <span className="flex h-full flex-col justify-between gap-6 p-5 md:p-6">
      <span className="flex flex-col gap-1">
        <span className="text-xs font-medium tracking-wide text-ink-muted tabular-nums">{hobby.number}</span>
        <span className="font-display text-2xl leading-tight font-semibold md:text-3xl">{hobby.title}</span>
        <span className="text-sm text-ink-muted">
          {bento.booksRead(readBooks.length)} · {hobby.tagline}
        </span>
      </span>
      {/* Leque com as capas lidas mais recentemente. */}
      <span aria-hidden className="flex items-end justify-center pb-1">
        {recentCovers.map((b, i) => (
          <img
            key={b.id}
            src={b.cover}
            alt=""
            loading="lazy"
            decoding="async"
            style={{ '--r': `${(i - 2) * 5}deg`, zIndex: 5 - Math.abs(i - 2) } as CSSProperties}
            className="-mx-3 aspect-[2/3] w-[22%] max-w-36 rotate-[var(--r)] rounded-lg border border-line object-cover shadow-[0_4px_12px_rgb(28_26_22/0.07)] transition-transform duration-300 ease-out group-hover:-translate-y-1"
          />
        ))}
      </span>
    </span>
  )
}

function FashionTile({ hobby }: { hobby: LocalizedHobby }) {
  const { bento } = useT()
  return (
    <span className="flex h-full flex-col gap-4 p-4 md:p-5">
      {featuredPieces.length > 0 ? (
        <span aria-hidden className="grid min-h-0 flex-1 grid-cols-2 gap-1.5">
          {featuredPieces.map((p) => (
            <FramedImage key={p.id} src={p.photo} framing={p.framing} className="min-h-20 rounded-lg" />
          ))}
        </span>
      ) : (
        <span aria-hidden className="font-display text-7xl leading-none font-semibold text-accent-ink">
          {hobby.number}
        </span>
      )}
      <span className="flex flex-col gap-1">
        <span className="text-xs font-medium tracking-wide text-ink-muted tabular-nums">{hobby.number}</span>
        <span className="font-display text-2xl leading-tight font-semibold">{hobby.title}</span>
        <span className="text-sm text-ink-muted">
          {bento.looks(looks.length)} · {hobby.tagline}
        </span>
      </span>
    </span>
  )
}

/** Faixa da área extra (receitas), fora do grid principal. */
export function RecipesStrip({ onOpen }: { onOpen: () => void }) {
  const t = useT()
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex w-full items-center justify-between gap-4 rounded-3xl border border-dashed border-line-strong bg-surface px-5 py-4 text-left transition-colors duration-150 hover:border-ink-muted md:px-6"
    >
      <span className="flex flex-col">
        <span className="text-xs font-medium tracking-wide text-ink-muted uppercase">{t.panel.extra}</span>
        <span className="font-display text-lg font-semibold">{t.recipes.title}</span>
        <span className="text-sm text-ink-muted">{t.recipes.strip}</span>
      </span>
      <ArrowUpRight aria-hidden className="size-5 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </button>
  )
}
