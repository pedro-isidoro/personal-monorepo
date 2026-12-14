import { sectionPath } from '../../content/sections'
import { getStackGroups } from '../../content/stack'
import { useT } from '../../i18n'
import { Badge } from '../ui/badge'
import { PathLabel } from '../ui/PathLabel'
import { isStackLit, isUsedAtWork, useHighlight } from './highlight'

export function Stack() {
  const { highlight, setHighlight } = useHighlight()
  const t = useT()
  const stackGroups = getStackGroups(t)

  return (
    <section id="stack" aria-labelledby="stack-title">
      <PathLabel path={sectionPath('stack', t)} />
      <h2 id="stack-title" className="mt-4 text-h2 tracking-[-0.01em] text-ink">
        {t.stack.title}
      </h2>
      <p className="mt-2 text-sm text-ink-muted">{t.stack.intro}</p>

      <div className="mt-6 space-y-3">
        {stackGroups.map((group) => (
          <div key={group.id} className={group.study ? 'border border-dashed border-line-strong p-4' : 'panel p-4'}>
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-mono text-xs text-accent-ink">{group.title}</h3>
              {group.study && (
                <span className="font-mono text-xs text-ink-muted">{t.stack.studyBadge}</span>
              )}
            </div>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => {
                const linked = isUsedAtWork(item.id)
                return (
                  <Badge
                    key={item.id}
                    asChild
                    variant={group.study ? 'dashed' : 'solid'}
                    active={isStackLit(highlight, item.id)}
                  >
                    <li
                      onMouseEnter={linked ? () => setHighlight({ source: 'stack', id: item.id }) : undefined}
                      onMouseLeave={linked ? () => setHighlight(null) : undefined}
                      className={linked ? 'cursor-default' : undefined}
                    >
                      {item.label}
                    </li>
                  </Badge>
                )
              })}
            </ul>
            {group.note && <p className="mt-3 text-xs text-ink-muted">{group.note}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}
