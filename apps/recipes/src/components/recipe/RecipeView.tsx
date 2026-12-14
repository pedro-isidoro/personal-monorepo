import { Check, ChevronLeft, ChevronRight, Info, Lightbulb, RotateCcw, Smartphone, X } from 'lucide-react'
import type { MouseEvent, ReactNode } from 'react'
import type { Recipe } from '../../data/types'
import { useChecklist } from '../../hooks/useChecklist'
import { useWakeLock } from '../../hooks/useWakeLock'
import { useT } from '../../i18n'
import { ingredientCount, ingredientText } from '../../lib/recipes'
import { Button } from '@personal/shared/components/button'
import { DialogTitle } from '@personal/shared/components/dialog'
import { IconButton } from '@personal/shared/components/icon-button'

export const RECIPE_TITLE_ID = 'receita-titulo'

interface TopBarProps {
  recipe: Recipe
  position: number
  total: number
  prev: Recipe | null
  next: Recipe | null
  onGo: (slug: string) => void
  onClose: () => void
}

/** Barra fixa no topo da receita: posição na lista, anterior/próxima e fechar. */
export function RecipeTopBar({ recipe, position, total, prev, next, onGo, onClose }: TopBarProps) {
  const t = useT()
  return (
    <div className="flex h-16 shrink-0 items-center gap-2 border-b border-line bg-bg px-3 md:px-5">
      <IconButton label={t.recipe.prev} tooltipWhenDisabled onClick={() => prev && onGo(prev.slug)} disabled={!prev}>
        <ChevronLeft aria-hidden className="size-5" />
      </IconButton>
      <IconButton label={t.recipe.next} tooltipWhenDisabled onClick={() => next && onGo(next.slug)} disabled={!next}>
        <ChevronRight aria-hidden className="size-5" />
      </IconButton>
      <p className="min-w-0 flex-1 truncate px-1 text-sm text-ink-muted" aria-live="polite">
        <span className="font-medium text-ink">{t.categories[recipe.category].label}</span>
        <span aria-hidden> · </span>
        <span className="sr-only">{t.recipe.positionSr}</span>
        {t.recipe.position(position, total)}
      </p>
      <IconButton label={t.recipe.close} tooltipSide="left" onClick={onClose}>
        <X aria-hidden className="size-5" />
      </IconButton>
    </div>
  )
}

interface RecipeViewProps {
  recipe: Recipe
  related: Recipe[]
  prev: Recipe | null
  next: Recipe | null
  active: boolean
  onGo: (slug: string) => void
}

/** Conteúdo da receita. Montado com key={slug}: cada receita começa do topo e com o próprio checklist. */
export function RecipeView({ recipe, related, prev, next, active, onGo }: RecipeViewProps) {
  const t = useT()
  const checklist = useChecklist(recipe.slug)
  const wakeLock = useWakeLock(active)
  const totalIngredients = ingredientCount(recipe)
  const gathered = recipe.ingredients.reduce(
    (n, g) => n + g.items.filter((i) => checklist.ingredients.has(ingredientText(i))).length,
    0,
  )
  const done = recipe.steps.filter((_, i) => checklist.steps.has(i)).length
  const hasMarks = gathered > 0 || done > 0
  const category = t.categories[recipe.category]

  return (
    <article className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-6 md:px-8 md:py-8">
      {/* Cabeçalho: foto e título */}
      <header className="grid gap-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-end md:gap-8">
        <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface-2">
          <img
            src={recipe.image.src}
            alt={recipe.image.alt}
            decoding="async"
            style={{ objectPosition: recipe.image.position }}
            className="size-full object-cover"
          />
        </div>
        <div className="flex flex-col gap-4">
          <p className="text-xs font-medium tracking-wide text-ink-muted uppercase">{category.singular}</p>
          <DialogTitle id={RECIPE_TITLE_ID} tabIndex={-1} data-autofocus className="text-3xl focus:outline-none md:text-4xl">
            {recipe.title}
          </DialogTitle>
          <p className="text-ink-muted">
            {t.card.ingredients(totalIngredients)} · {t.card.steps(recipe.steps.length)}
          </p>
          <div className="flex flex-wrap gap-2">
            {wakeLock.supported && (
              <Button
                type="button"
                variant="outline"
                aria-pressed={wakeLock.enabled}
                onClick={() => void wakeLock.toggle()}
                className="aria-pressed:border-accent aria-pressed:bg-accent-soft"
              >
                <Smartphone aria-hidden className="size-4" />
                {wakeLock.enabled ? t.recipe.wakeLockOn : t.recipe.wakeLockOff}
              </Button>
            )}
            <Button variant="ghost" type="button" onClick={checklist.reset} disabled={!hasMarks}>
              <RotateCcw aria-hidden className="size-4" />
              {t.recipe.reset}
            </Button>
          </div>
          {/* Atalhos para as seções no celular, onde elas ficam empilhadas. */}
          <nav aria-label={t.recipe.sectionsNav} className="flex gap-2 md:hidden">
            <Button asChild variant="ghost">
              <a href="#ingredientes" onClick={jumpTo('ingredientes')}>
                {t.recipe.ingredients}
              </a>
            </Button>
            <Button asChild variant="ghost">
              <a href="#preparo" onClick={jumpTo('preparo')}>
                {t.recipe.method}
              </a>
            </Button>
          </nav>
        </div>
      </header>

      {(recipe.pending || recipe.tips) && (
        <div className="grid gap-3 md:grid-cols-2">
          {recipe.pending?.map((text) => (
            <Note key={text} icon={<Info aria-hidden className="size-5" />} title={t.recipe.pending}>
              {text}
            </Note>
          ))}
          {recipe.tips?.map((text) => (
            <Note key={text} icon={<Lightbulb aria-hidden className="size-5" />} title={t.recipe.tip}>
              {text}
            </Note>
          ))}
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
        {/* Ingredientes */}
        <section
          id="ingredientes"
          aria-labelledby="ingredientes-titulo"
          className="scroll-mt-4 rounded-2xl border border-line bg-surface p-5 shadow-[var(--edge)] lg:sticky lg:top-6"
        >
          <SectionHeading id="ingredientes-titulo" title={t.recipe.ingredients} progress={t.recipe.gathered(gathered, totalIngredients)} count={gathered} total={totalIngredients} />
          <div className="mt-4 flex flex-col gap-5">
            {recipe.ingredients.map((group, gi) => (
              <div key={group.title ?? gi}>
                {group.title && <h4 className="mb-1 text-sm font-semibold text-ink-muted">{group.title}</h4>}
                <ul className="divide-y divide-line">
                  {group.items.map((ingredient) => {
                    const text = ingredientText(ingredient)
                    const checked = checklist.ingredients.has(text)
                    return (
                      <li key={text}>
                        <label className="flex min-h-11 cursor-pointer items-start gap-3 py-2.5">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => checklist.toggleIngredient(text)}
                            className="mt-0.5 size-5 shrink-0 cursor-pointer"
                          />
                          <span
                            className={`transition-colors duration-150 ${checked ? 'text-ink-muted line-through decoration-line-strong' : ''}`}
                          >
                            {ingredient.qty && <span className="font-semibold">{ingredient.qty} </span>}
                            {ingredient.item}
                            {ingredient.note && <span className="text-ink-muted"> {ingredient.note}</span>}
                          </span>
                        </label>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Modo de preparo */}
        <section id="preparo" aria-labelledby="preparo-titulo" className="scroll-mt-4">
          <SectionHeading id="preparo-titulo" title={t.recipe.method} progress={t.recipe.done(done, recipe.steps.length)} count={done} total={recipe.steps.length} />
          <p className="mt-1 text-sm text-ink-muted">{t.recipe.stepHint}</p>
          <ol className="mt-4 flex flex-col gap-1">
            {recipe.steps.map((step, i) => {
              const checked = checklist.steps.has(i)
              return (
                <li key={i}>
                  <label className="relative flex cursor-pointer gap-4 rounded-xl p-3 transition-colors duration-150 hover:bg-surface-2 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent">
                    <input type="checkbox" checked={checked} onChange={() => checklist.toggleStep(i)} className="sr-only" />
                    <span
                      aria-hidden
                      className={`grid size-9 shrink-0 place-items-center rounded-full border text-sm font-semibold tabular-nums transition-colors duration-150 ${
                        checked ? 'border-accent bg-accent text-on-accent' : 'border-line-strong bg-surface text-ink'
                      }`}
                    >
                      {checked ? <Check className="size-4" strokeWidth={2.5} /> : i + 1}
                    </span>
                    <span className={`pt-1.5 text-base leading-relaxed transition-colors duration-150 ${checked ? 'text-ink-muted' : ''}`}>
                      <span className="sr-only">{t.recipe.step(i + 1)}</span>
                      {step}
                    </span>
                  </label>
                </li>
              )
            })}
          </ol>
        </section>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="relacionadas-titulo" className="flex flex-col gap-4 border-t border-line pt-8">
          <h3 id="relacionadas-titulo" className="text-xl">
            {t.recipe.related(category.label)}
          </h3>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <button
                  type="button"
                  onClick={() => onGo(r.slug)}
                  className="flex w-full items-center gap-3 rounded-xl border border-line bg-surface p-2 pr-4 text-left transition-colors duration-150 hover:border-line-strong"
                >
                  <img
                    src={r.image.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: r.image.position }}
                    className="size-16 shrink-0 rounded-lg object-cover"
                  />
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate font-medium">{r.title}</span>
                    <span className="text-sm text-ink-muted">{t.card.ingredients(ingredientCount(r))}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav aria-label={t.recipe.pager} className="grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
        {prev ? (
          <PagerLink direction="prev" recipe={prev} onGo={onGo} />
        ) : (
          <span className="hidden sm:block" />
        )}
        {next && <PagerLink direction="next" recipe={next} onGo={onGo} />}
      </nav>
    </article>
  )
}

function jumpTo(id: string) {
  return (event: MouseEvent) => {
    // Rola dentro da receita sem trocar o hash (o hash guarda a receita aberta).
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView({ block: 'start' })
  }
}

function SectionHeading({ id, title, progress, count, total }: { id: string; title: string; progress: string; count: number; total: number }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <h3 id={id} className="text-2xl">
          {title}
        </h3>
        <span className="text-sm text-ink-muted tabular-nums">
          {progress}
        </span>
      </div>
      <div aria-hidden className="h-1 overflow-hidden rounded-full bg-surface-2">
        <div
          className="h-full origin-left rounded-full bg-accent transition-transform duration-300 ease-[var(--ease-out-soft)]"
          style={{ transform: `scaleX(${total ? count / total : 0})` }}
        />
      </div>
    </div>
  )
}

function Note({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-3 rounded-xl border border-line bg-surface-2 p-4 text-sm">
      <span className="shrink-0 text-ink-muted">{icon}</span>
      <p>
        <span className="font-semibold">{title}: </span>
        {children}
      </p>
    </div>
  )
}

function PagerLink({ direction, recipe, onGo }: { direction: 'prev' | 'next'; recipe: Recipe; onGo: (slug: string) => void }) {
  const t = useT()
  const isNext = direction === 'next'
  return (
    <button
      type="button"
      onClick={() => onGo(recipe.slug)}
      className={`flex min-h-16 items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 transition-colors duration-150 hover:border-line-strong ${
        isNext ? 'justify-end text-right sm:col-start-2' : 'text-left'
      }`}
    >
      {!isNext && <ChevronLeft aria-hidden className="size-5 shrink-0 text-ink-muted" />}
      <span className="flex min-w-0 flex-col">
        <span className="text-sm text-ink-muted">{isNext ? t.recipe.pagerNext : t.recipe.pagerPrev}</span>
        <span className="truncate font-medium">{recipe.title}</span>
      </span>
      {isNext && <ChevronRight aria-hidden className="size-5 shrink-0 text-ink-muted" />}
    </button>
  )
}
