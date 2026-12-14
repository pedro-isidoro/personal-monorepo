import { GraduationCap } from 'lucide-react'
import { getEducation } from '../../content/education'
import { sectionPath } from '../../content/sections'
import { useT } from '../../i18n'
import { SectionFrame } from '../layout/SectionFrame'

export function Education() {
  const t = useT()
  const education = getEducation(t)
  return (
    <SectionFrame id="formacao" path={sectionPath('formacao', t)} title={t.education.title}>
      <ol className="space-y-4 lg:pl-[14rem]">
        {education.map((item) => (
          <li key={item.institution} className="panel grid gap-3 p-4 md:grid-cols-[11rem_1fr] md:gap-6 md:p-6">
            <p className="font-mono text-xs leading-6 text-ink-muted">
              <time dateTime={item.start.iso}>{item.start.label}</time> — <time dateTime={item.end.iso}>{item.end.label}</time>
            </p>
            <div className="flex gap-3">
              <GraduationCap aria-hidden className="mt-1 size-4 shrink-0 text-accent" />
              <div>
                <h3 className="text-h3 font-medium text-ink">{item.institution}</h3>
                <p className="mt-1 text-ink-muted">{item.course}</p>
                <p className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-ok-ink">
                  <span aria-hidden className="size-1.5 rounded-full bg-ok" />
                  {t.education.done}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </SectionFrame>
  )
}
