import { getExperience, type Delivery } from '../../content/experience'
import { sectionPath } from '../../content/sections'
import { stackLabel } from '../../content/stack'
import { useT } from '../../i18n'
import { Badge } from '../ui/badge'
import { PathLabel } from '../ui/PathLabel'
import { COMPANY_ID, isCardLit, isStackLit, useHighlight } from './highlight'

function DeliveryCard({ delivery, index }: { delivery: Delivery; index: number }) {
  const { highlight, setHighlight } = useHighlight()
  const t = useT()
  const lit = isCardLit(highlight, delivery.id)
  const enter = () => setHighlight({ source: 'card', id: delivery.id })
  const leave = () => setHighlight(null)

  return (
    <li>
      <article
        tabIndex={0}
        aria-labelledby={`delivery-${delivery.id}`}
        onMouseEnter={enter}
        onMouseLeave={leave}
        onFocus={enter}
        onBlur={leave}
        className={`panel group p-4 transition-colors duration-150 md:p-6 ${lit ? 'ticks border-accent' : 'hover:border-line-strong'}`}
      >
        <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className={`font-mono text-xs ${lit ? 'text-accent-ink' : 'text-ink-muted'}`}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 id={`delivery-${delivery.id}`} className="text-h3 font-medium text-ink">
            {delivery.title}
          </h3>
          <span className="font-mono text-xs text-ink-muted md:ml-auto">{delivery.path}</span>
        </header>

        <ul className="mt-4 max-w-[70ch] space-y-2 text-ink">
          {delivery.points.map((point) => (
            <li key={point} className="grid grid-cols-[0.75rem_1fr] gap-2">
              <span aria-hidden className="mt-[0.6em] h-px w-2 bg-accent" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {delivery.stack.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2" aria-label={t.experience.techUsed}>
            {delivery.stack.map((id) => (
              <Badge key={id} asChild active={lit || isStackLit(highlight, id)}>
                <li>{stackLabel(id, t)}</li>
              </Badge>
            ))}
          </ul>
        )}
        {delivery.topics && (
          <p className={`${delivery.stack.length > 0 ? 'mt-3' : 'mt-6'} font-mono text-xs text-ink-muted`}>
            {delivery.topics.join(' · ')}
          </p>
        )}
      </article>
    </li>
  )
}

function CompanyPanel() {
  const { highlight, setHighlight } = useHighlight()
  const t = useT()
  const experience = getExperience(t)
  const lit = isCardLit(highlight, COMPANY_ID)
  const enter = () => setHighlight({ source: 'card', id: COMPANY_ID })
  const leave = () => setHighlight(null)

  return (
    <article
      tabIndex={0}
      aria-labelledby="company-title"
      onMouseEnter={enter}
      onMouseLeave={leave}
      onFocus={enter}
      onBlur={leave}
      className={`panel mt-6 p-4 transition-colors duration-150 md:p-6 ${lit ? 'ticks border-accent' : 'hover:border-line-strong'}`}
    >
      <header className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-4">
        <h3 id="company-title" className="text-h3 font-medium text-ink">
          {experience.company} <span className="text-ink-muted">— {experience.role}</span>
        </h3>
        <p className="flex shrink-0 items-center gap-2 font-mono text-xs text-ink-muted md:pt-2">
          <span aria-hidden className="size-1.5 rounded-full bg-ok" />
          <time dateTime={experience.start.iso}>{experience.start.label}</time> — {t.date.present}
        </p>
      </header>
      <p className="mt-2 max-w-[70ch] text-sm text-ink-muted">{experience.context}</p>

      <p className="mt-4 font-mono text-xs text-ink-muted">{t.experience.techAt(experience.company)}</p>
      <ul className="mt-2 flex flex-wrap gap-2" aria-label={t.experience.techAtLabel(experience.company)}>
        {experience.stack.map((id) => (
          <Badge key={id} asChild active={lit || isStackLit(highlight, id)}>
            <li>{stackLabel(id, t)}</li>
          </Badge>
        ))}
      </ul>
    </article>
  )
}

export function Experience() {
  const t = useT()
  const experience = getExperience(t)
  return (
    <section id="experiencia" aria-labelledby="experiencia-title">
      <PathLabel path={sectionPath('experiencia', t)} />
      <h2 id="experiencia-title" className="mt-4 text-h2 tracking-[-0.01em] text-ink">
        {t.experience.title}
      </h2>

      <CompanyPanel />

      <p className="mt-6 hidden font-mono text-xs text-ink-muted [@media(hover:hover)_and_(min-width:80rem)]:block">
        {t.experience.hint}
      </p>

      <ol className="mt-4 space-y-4" aria-label={t.experience.deliveriesLabel(experience.company)}>
        {experience.deliveries.map((d, i) => (
          <DeliveryCard key={d.id} delivery={d} index={i} />
        ))}
      </ol>
    </section>
  )
}
