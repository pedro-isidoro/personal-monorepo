import type { ReactNode } from 'react'
import { PathLabel } from '../ui/PathLabel'

interface SectionFrameProps {
  id: string
  path: string
  title: string
  intro?: ReactNode
  children: ReactNode
  className?: string
}

/** Moldura padrão de seção: régua superior, caminho em mono, título e conteúdo. */
export function SectionFrame({ id, path, title, intro, children, className = '' }: SectionFrameProps) {
  const headingId = `${id}-title`
  return (
    <section id={id} aria-labelledby={headingId} className={`border-t border-line py-16 md:py-24 ${className}`}>
      <header className="mb-10 grid gap-3 md:mb-12 lg:grid-cols-[12rem_1fr] lg:gap-8">
        <PathLabel path={path} className="self-start pt-2" />
        <div className="max-w-2xl">
          <h2 id={headingId} className="text-h2 tracking-[-0.01em] text-ink">
            {title}
          </h2>
          {intro && <div className="mt-3 text-ink-muted">{intro}</div>}
        </div>
      </header>
      {children}
    </section>
  )
}
