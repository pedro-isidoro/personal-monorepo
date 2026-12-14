import { sectionPath } from '../../content/sections'
import { useT } from '../../i18n'
import { SectionFrame } from '../layout/SectionFrame'

export function About() {
  const t = useT()
  const about = t.about
  return (
    <SectionFrame id="sobre" path={sectionPath('sobre', t)} title={about.title}>
      <div className="grid gap-10 lg:pl-[14rem] lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="max-w-[68ch] space-y-4 text-ink">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p className="pt-2 font-mono text-sm text-accent-ink">
            <span className="sr-only">{about.traitsLabel}</span>
            {about.traits.join(' · ')}
          </p>
        </div>

        <aside aria-label={about.factsLabel} className="panel w-full max-w-xl self-start lg:max-w-none">
          <p className="border-b border-line px-4 py-3 font-mono text-xs text-ink-muted">{about.factsFile}</p>
          <dl className="divide-y divide-line">
            {about.spec.map((row) => (
              <div key={row.key} className="grid grid-cols-[6rem_1fr] gap-3 px-4 py-3 text-sm">
                <dt className="font-mono text-xs leading-5 text-accent-ink">{row.key}</dt>
                <dd className="text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </SectionFrame>
  )
}
