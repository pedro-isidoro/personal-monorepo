import { useEffect, useState } from 'react'

/** Retorna o id da seção que ocupa a faixa superior da viewport. */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (elements.length === 0) return

    const visible = new Map<string, boolean>()

    const pick = () => {
      // A última seção é curta: no fim da página, ela é a ativa.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) return setActive(ids[ids.length - 1])
      const first = ids.find((id) => visible.get(id))
      if (first) setActive(first)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting)
        pick()
      },
      // Faixa entre 20% e 45% da altura: a seção "lida" no momento.
      { rootMargin: '-20% 0px -55% 0px' },
    )

    elements.forEach((el) => observer.observe(el))
    window.addEventListener('scroll', pick, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', pick)
    }
  }, [ids])

  return active
}
