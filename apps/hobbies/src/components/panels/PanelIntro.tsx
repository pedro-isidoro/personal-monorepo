import type { ReactNode } from 'react'
import type { LocalizedHobby } from '../../i18n'

/** Abertura comum das gavetas: imagem (se houver) e texto do hobby. */
export function PanelIntro({ hobby, aside }: { hobby: LocalizedHobby; aside?: ReactNode }) {
  return (
    <section className="grid gap-6 @2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] @2xl:items-center">
      {hobby.image && (
        <img
          src={hobby.image.src}
          alt={hobby.imageAlt}
          style={{ objectPosition: hobby.image.position }}
          className="aspect-[16/10] w-full rounded-2xl border border-line object-cover"
          loading="lazy"
          decoding="async"
        />
      )}
      <div className="flex flex-col gap-3">
        {hobby.intro.map((p) => (
          <p key={p} className="max-w-[62ch] text-base text-pretty md:text-lg">
            {p}
          </p>
        ))}
        {aside}
      </div>
    </section>
  )
}
