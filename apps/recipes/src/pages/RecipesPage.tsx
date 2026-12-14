import { useEffect, useMemo, useRef, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router'
import { routes } from '../app/routes'
import { EmptyState, RecipeCard, SearchField } from '../components/browse/Browse'
import { About } from '../components/layout/Layout'
import { RECIPE_TITLE_ID, RecipeTopBar, RecipeView } from '../components/recipe/RecipeView'
import { Dialog, DialogContent } from '@personal/shared/components/dialog'
import { PathTabs } from '@personal/shared/components/path-tabs'
import { categories, isCategoryId } from '../data/categories'
import { recipeBySlug, recipes } from '../data/recipes'
import type { CategoryId } from '../data/types'
import { searchRecipes } from '../lib/recipes'
import { useT } from '../i18n'

type CategoryFilter = 'todas' | CategoryId

/** /receitas/slug ou /bolos/receitas/slug. */
const RECIPE_PATH = /^\/(?:[a-z]+\/)?receitas\/([a-z0-9-]+)\/?$/

/** Lista de receitas; a categoria vem do caminho, e a receita aberta aparece no painel por cima. */
export function RecipesPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const searchRef = useRef<HTMLInputElement>(null)
  const t = useT()

  const first = location.pathname.split('/').filter(Boolean)[0] ?? null
  const category = isCategoryId(first) ? first : null
  const slugMatch = RECIPE_PATH.exec(location.pathname)?.[1]
  const slug = slugMatch && recipeBySlug.has(slugMatch) ? slugMatch : null
  const [query, setQuery] = useState('')

  const listPath = category ? routes.category(category) : routes.home
  // Abrir empilha uma entrada (o "voltar" fecha); trocar de receita aberta substitui.
  const open = (next: string) => navigate(routes.recipe(next, category ?? undefined), { state: { fromList: true } })
  const go = (next: string) => navigate(routes.recipe(next, category ?? undefined), { replace: true, state: location.state })
  const close = () => {
    if ((location.state as { fromList?: boolean } | null)?.fromList) navigate(-1)
    else navigate(listPath, { replace: true })
  }

  const matches = useMemo(() => searchRecipes(recipes, query), [query])
  const visible = category ? matches.filter((m) => m.recipe.category === category) : matches
  const counts = Object.fromEntries(
    categories.map((c) => [c.id, matches.filter((m) => m.recipe.category === c.id).length]),
  ) as Record<CategoryId, number>

  // Mantém a última receita montada enquanto o painel anima a saída.
  const [lastSlug, setLastSlug] = useState(slug)
  if (slug !== null && slug !== lastSlug) setLastSlug(slug)
  const shown = recipeBySlug.get(slug ?? lastSlug ?? '') ?? null

  // Anterior/próxima seguem a lista filtrada; se a receita não está nela (link direto), seguem todas.
  const visibleRecipes = visible.map((m) => m.recipe)
  const navList = shown && visibleRecipes.includes(shown) ? visibleRecipes : recipes
  const index = shown ? navList.indexOf(shown) : -1
  const prev = index > 0 ? navList[index - 1] : null
  const next = index >= 0 && index < navList.length - 1 ? navList[index + 1] : null
  const related = shown ? recipes.filter((r) => r.category === shown.category && r !== shown) : []

  // Ao trocar de receita com o painel aberto, se o foco sumiu junto com o botão clicado, vai para o título.
  const previousSlug = useRef(slug)
  useEffect(() => {
    const before = previousSlug.current
    previousSlug.current = slug
    if (!before || !slug || before === slug) return
    const active = document.activeElement
    const dialog = document.querySelector('[data-slot=dialog-content][data-state=open]')
    if (!active || active === document.body || !dialog?.contains(active)) {
      document.getElementById(RECIPE_TITLE_ID)?.focus({ preventScroll: true })
    }
  }, [slug])

  // "/" leva à busca (fora de campos de texto e com a receita fechada).
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return
      if (document.querySelector('[data-slot=dialog-content][data-state=open]')) return
      event.preventDefault()
      searchRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Receita desconhecida no endereço (/bolos/receitas/xyz): volta para a lista.
  if (slugMatch && !slug) return <Navigate to={listPath} replace />

  const trimmed = query.trim()
  const status = [
    t.list.count(visible.length),
    category ? t.list.inCategory(t.categories[category].label) : '',
    trimmed ? t.list.withQuery(trimmed) : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <main id="topo" className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 pb-16 md:gap-16 md:px-8">
        <section aria-labelledby="titulo" className="flex flex-col gap-6 pt-10 md:pt-16">
          <div className="flex flex-col gap-3">
            <h1 id="titulo" className="text-4xl md:text-5xl">
              {t.site.title}
            </h1>
            <p className="max-w-[56ch] text-lg text-ink-muted">{t.site.intro}</p>
          </div>
          <SearchField ref={searchRef} value={query} onChange={setQuery} />
        </section>

        <section id="receitas" aria-labelledby="receitas-titulo" className="flex flex-col gap-5">
          <h2 id="receitas-titulo" className="sr-only">
            {t.list.heading}
          </h2>
          <div className="sticky top-16 z-20 -mx-4 bg-bg px-4 pt-2 md:-mx-8 md:px-8">
            <PathTabs<CategoryFilter>
              label={t.list.categoryTabs}
              value={category ?? 'todas'}
              to={(value) => (value === 'todas' ? routes.home : routes.category(value))}
              options={[
                { value: 'todas', label: t.list.all, count: matches.length },
                ...categories.map((c) => ({ value: c.id, label: t.categories[c.id].label, count: counts[c.id] })),
              ]}
            />
          </div>
          <p aria-live="polite" className="text-sm text-ink-muted">
            {status}
          </p>
          {visible.length > 0 ? (
            <ul key={`${category}-${trimmed}`} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((result, i) => (
                <RecipeCard key={result.recipe.slug} result={result} index={i} onOpen={open} />
              ))}
            </ul>
          ) : (
            <EmptyState
              category={category}
              query={query}
              onClearQuery={() => {
                setQuery('')
                searchRef.current?.focus()
              }}
              onShowAll={() => navigate(routes.home)}
            />
          )}
        </section>

        <About />
      </main>

      <Dialog open={slug !== null} onOpenChange={(open) => !open && close()}>
        <DialogContent aria-labelledby={RECIPE_TITLE_ID} className="recipe-sheet">
          {shown && (
            <div className="flex h-full flex-col">
              <RecipeTopBar
                recipe={shown}
                position={index + 1}
                total={navList.length}
                prev={prev}
                next={next}
                onGo={go}
                onClose={close}
              />
              <div key={shown.slug} className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain">
                <RecipeView recipe={shown} related={related} prev={prev} next={next} active={slug !== null} onGo={go} />
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
