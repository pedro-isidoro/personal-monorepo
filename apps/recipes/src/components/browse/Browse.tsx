import { ArrowRight, Search, X } from 'lucide-react'
import type { Ref } from 'react'
import { categoryById } from '../../data/categories'
import type { CategoryId } from '../../data/types'
import { ingredientCount, plural, type SearchResult } from '../../lib/recipes'
import { Button } from '@personal/shared/components/button'
import { Empty, EmptyContent, EmptyDescription, EmptyTitle } from '@personal/shared/components/empty'
import { Input } from '@personal/shared/components/input'
import { Kbd } from '../ui/kbd'
import { Label } from '@personal/shared/components/label'

interface SearchFieldProps {
  value: string
  onChange: (value: string) => void
  ref?: Ref<HTMLInputElement>
}

export function SearchField({ value, onChange, ref }: SearchFieldProps) {
  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <Label htmlFor="busca">Buscar por receita ou ingrediente</Label>
      <div className="relative">
        <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-muted" />
        <Input
          ref={ref}
          id="busca"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && value) {
              event.preventDefault()
              onChange('')
            }
          }}
          placeholder="Ex.: chocolate, fermento, maçã"
          autoComplete="off"
          enterKeyHint="search"
          className="h-13 pr-14 pl-12 shadow-[var(--edge)] hover:border-ink-muted"
        />
        {value ? (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Limpar busca"
            className="absolute top-1/2 right-1 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted hover:bg-surface-2 hover:text-ink"
          >
            <X aria-hidden className="size-5" />
          </button>
        ) : (
          <Kbd aria-hidden className="pointer-events-none absolute top-1/2 right-4 hidden -translate-y-1/2 md:block">
            /
          </Kbd>
        )}
      </div>
    </div>
  )
}

interface RecipeCardProps {
  result: SearchResult
  index: number
  onOpen: (slug: string) => void
}

export function RecipeCard({ result, index, onOpen }: RecipeCardProps) {
  const { recipe, ingredientHits } = result
  const hits = ingredientHits.slice(0, 2)
  const more = ingredientHits.length - hits.length
  return (
    <li className="card-enter" style={{ animationDelay: `${Math.min(index, 8) * 30}ms` }}>
      <button
        type="button"
        onClick={() => onOpen(recipe.slug)}
        className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface text-left shadow-[var(--edge)] transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-line-strong"
      >
        <span className="block aspect-[4/3] w-full overflow-hidden bg-surface-2">
          <img
            src={recipe.image.src}
            alt=""
            loading="lazy"
            decoding="async"
            style={{ objectPosition: recipe.image.position }}
            className="size-full object-cover transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
          />
        </span>
        <span className="flex flex-1 flex-col gap-2 p-4">
          <span className="text-xs font-medium tracking-wide text-ink-muted uppercase">
            {categoryById[recipe.category].singular}
          </span>
          <span className="font-display text-xl leading-tight font-semibold">{recipe.title}</span>
          <span className="text-sm text-ink-muted">
            {plural(ingredientCount(recipe), 'ingrediente', 'ingredientes')} · {plural(recipe.steps.length, 'passo', 'passos')}
          </span>
          {hits.length > 0 && (
            <span className="mt-1 flex flex-col gap-1 rounded-lg bg-accent-soft px-3 py-2 text-sm">
              <span className="text-ink-muted">Leva:</span>
              {hits.map((hit) => (
                <span key={hit} className="text-ink">
                  {hit}
                </span>
              ))}
              {more > 0 && <span className="text-ink-muted">e mais {more}</span>}
            </span>
          )}
          <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-accent">
            Ver receita
            <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </span>
      </button>
    </li>
  )
}

interface EmptyStateProps {
  category: CategoryId | null
  query: string
  onClearQuery: () => void
  onShowAll: () => void
}

export function EmptyState({ category, query, onClearQuery, onShowAll }: EmptyStateProps) {
  const trimmed = query.trim()
  const label = category ? categoryById[category].label.toLowerCase() : null
  return (
    <Empty align="start">
      {trimmed ? (
        <>
          <EmptyTitle>
            Nenhuma receita {label ? `de ${label} ` : ''}com “{trimmed}”
          </EmptyTitle>
          <EmptyDescription>Confira a grafia ou tente outro ingrediente.</EmptyDescription>
        </>
      ) : (
        <>
          <EmptyTitle>Ainda não há {label} por aqui</EmptyTitle>
          <EmptyDescription>Essa parte do caderno ainda está em branco.</EmptyDescription>
        </>
      )}
      <EmptyContent>
        {trimmed && (
          <Button type="button" onClick={onClearQuery}>
            Limpar busca
          </Button>
        )}
        {category && (
          <Button type="button" variant={trimmed ? 'outline' : 'default'} onClick={onShowAll}>
            Ver todas as categorias
          </Button>
        )}
      </EmptyContent>
    </Empty>
  )
}
