import { ArrowUpRight, ChefHat, Moon, Sun } from 'lucide-react'
import { site } from '../../data/site'
import { useTheme } from '@personal/shared/hooks/use-theme'
import { IconButton } from '@personal/shared/components/icon-button'
import { LocaleSelect } from '@personal/shared/components/locale-select'
import { useT } from '../../i18n'

export function Header() {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  const t = useT()
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4 md:px-8">
        <a href="#topo" className="mr-auto inline-flex min-h-11 items-center gap-2 font-display text-lg font-semibold">
          <ChefHat aria-hidden className="size-5 text-accent" strokeWidth={1.75} />
          {t.site.title}
        </a>
        <nav aria-label={t.header.sections} className="hidden items-center gap-1 text-sm font-medium sm:flex">
          <a href="#receitas" className="inline-flex min-h-11 items-center rounded-full px-3 text-ink-muted hover:text-ink">
            {t.header.recipes}
          </a>
          <a href="#sobre" className="inline-flex min-h-11 items-center rounded-full px-3 text-ink-muted hover:text-ink">
            {t.header.about}
          </a>
        </nav>
        <LocaleSelect look="square" />
        <IconButton label={dark ? t.header.lightTheme : t.header.darkTheme} onClick={toggle}>
          {dark ? <Sun aria-hidden className="size-5" /> : <Moon aria-hidden className="size-5" />}
        </IconButton>
      </div>
    </header>
  )
}

export function About() {
  const { about } = useT().site
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="grid items-center gap-6 rounded-2xl border border-line bg-surface p-5 shadow-[var(--edge)] sm:grid-cols-[10rem_1fr] sm:gap-8 sm:p-8"
    >
      <img
        src={site.about.image.src}
        alt={about.imageAlt}
        width={160}
        height={160}
        loading="lazy"
        decoding="async"
        className="size-28 rounded-2xl border border-line object-cover sm:size-40"
      />
      <div className="flex flex-col gap-3">
        <h2 id="sobre-titulo" className="text-2xl">
          {about.title}
        </h2>
        {about.text.map((paragraph) => (
          <p key={paragraph} className="max-w-[60ch] text-ink-muted">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  )
}

export function Footer() {
  const t = useT()
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-ink-muted md:flex-row md:items-center md:justify-between md:px-8">
        <p>© {new Date().getFullYear()} Pedro Isidoro</p>
        <ul aria-label={t.footer.contacts} className="flex flex-wrap gap-x-1 gap-y-1">
          {site.links.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 hover:bg-surface-2 hover:text-ink"
              >
                {t.footer.links[link.id]}
                <ArrowUpRight aria-hidden className="size-3.5" />
                <span className="sr-only"> {t.newTab}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
