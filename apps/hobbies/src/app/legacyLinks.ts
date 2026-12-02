import { isPanelId } from './routes'

/**
 * Links antigos abriam a gaveta pelo hash (/#cinema). Antes de o roteador ler a URL,
 * troca por /cinema sem criar entrada no histórico. Âncoras como #conteudo ficam como estão.
 */
export function redirectLegacyLinks() {
  const { pathname, hash } = window.location
  const id = decodeURIComponent(hash.slice(1))
  if (pathname === '/' && isPanelId(id)) window.history.replaceState(null, '', `/${id}`)
}
