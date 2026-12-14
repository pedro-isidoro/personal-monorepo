import { ArrowUpRight } from 'lucide-react'
import type { ActivityItem, PanelId } from '../../data/types'
import { useLocale } from '@personal/shared/hooks/use-locale'
import { useT } from '../../i18n'
import { activity, activityPanel, formatActivityDate, recentActivity } from '../../lib/activity'

/**
 * Faixa "Novidades" da página inicial: o que mudou nos hobbies desde as últimas sincronizações
 * (filme no diário, look ou peça nova, livro iniciado ou concluído). Sem novidades, não aparece.
 */
export function NewsStrip({ onOpen, items = activity }: { onOpen: (id: PanelId) => void; items?: readonly ActivityItem[] }) {
  const { news } = useT()
  const { locale } = useLocale()
  const recent = recentActivity(items)
  if (recent.length === 0) return null

  return (
    <section aria-labelledby="news-title" className="flex flex-col gap-3 rounded-3xl border border-line bg-surface p-5 md:p-6">
      <h2 id="news-title" className="text-xs font-medium tracking-wide text-ink-muted uppercase">
        {news.title}
      </h2>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {recent.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onOpen(activityPanel[item.kind])}
              className="group flex min-h-11 w-full items-center justify-between gap-3 rounded-2xl border border-line bg-bg px-4 py-3 text-left transition-colors duration-150 hover:border-line-strong"
            >
              <span className="flex min-w-0 flex-col">
                <span className="text-xs text-ink-muted">
                  {news.kinds[item.kind]} · <time dateTime={item.date}>{formatActivityDate(item.date, locale)}</time>
                </span>
                <span className="truncate text-sm font-medium">{item.title}</span>
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
