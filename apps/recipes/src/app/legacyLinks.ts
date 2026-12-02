import { isCategoryId } from '../data/categories'
import { recipeBySlug } from '../data/recipes'
import { routes } from './routes'

/**
 * Links antigos usavam ?categoria=bolos e #receita/pao-brioche. Antes de o roteador
 * ler a URL, troca pelos caminhos novos sem criar entrada no histórico.
 * Âncoras como #receitas e #sobre ficam como estão.
 */
export function redirectLegacyLinks() {
  const { pathname, search, hash } = window.location
  if (pathname !== '/') return
  const category = new URLSearchParams(search).get('categoria')
  const validCategory = isCategoryId(category) ? category : undefined
  const decoded = decodeURIComponent(hash.slice(1))
  const slug = decoded.startsWith('receita/') ? decoded.slice('receita/'.length) : null

  if (slug && recipeBySlug.has(slug)) {
    window.history.replaceState(null, '', routes.recipe(slug, validCategory))
  } else if (search.includes('categoria=')) {
    window.history.replaceState(null, '', `${validCategory ? routes.category(validCategory) : routes.home}${hash}`)
  }
}
