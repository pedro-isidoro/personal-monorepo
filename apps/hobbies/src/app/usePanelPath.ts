import { useLocation } from 'react-router'
import type { PanelId } from '../data/types'
import { isPanelId } from './routes'

/** Gaveta aberta e o filtro no caminho (/leitura/lidos → leitura, lidos). */
export function usePanelPath(): { panel: PanelId | null; filter: string | undefined } {
  const [first, second] = useLocation().pathname.split('/').filter(Boolean)
  return isPanelId(first) ? { panel: first, filter: second } : { panel: null, filter: undefined }
}
