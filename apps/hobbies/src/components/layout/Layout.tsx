import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import { hobbies } from '../../data/hobbies'
import { site } from '../../data/site'
import { useLocale } from '@personal/shared/hooks/use-locale'
import { useTheme } from '@personal/shared/hooks/use-theme'
import { useT } from '../../i18n'
import { books, shelfState } from '../../lib/books'
import { letterboxd } from '../../data/letterboxd'
import { Button } from '@personal/shared/components/button'
import { IconButton } from '@personal/shared/components/icon-button'
import { LocaleSelect } from '@personal/shared/components/locale-select'

const year = new Date().getFullYear()
const booksRead = books.filter((b) => shelfState(b) === 'lido').length

export function Header() {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'
  const t = useT()
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
      <a href="#inicio" className="flex min-h-11 items-center gap-3 rounded-full pr-2">
        <img src={site.avatar.src} alt="" className="size-9 rounded-full border border-line bg-surface object-cover" />
        {/* Em telas bem estreitas o nome fica só para leitor de tela, para o seletor de idioma caber no cabeçalho. */}
        <span className="font-display font-semibold whitespace-nowrap max-[29rem]:sr-only">{site.name}</span>
      </a>
      <div className="flex items-center gap-2">
        <Button asChild variant="ghost">
          <a href={site.links.portfolio} target="_blank" rel="noreferrer">
            <span className="sm:hidden">{t.header.portfolioShort}</span>
            <span className="hidden sm:inline">{t.header.portfolio}</span>
            <ArrowUpRight aria-hidden className="size-4" />
            <span className="sr-only">{t.newTab}</span>
          </a>
        </Button>
        <LocaleSelect look="square" />
        <IconButton label={isDark ? t.header.lightTheme : t.header.darkTheme} onClick={toggle}>
          {isDark ? <Sun aria-hidden className="size-4" /> : <Moon aria-hidden className="size-4" />}
        </IconButton>
      </div>
    </header>
  )
}

export function Hero() {
  const { hero } = useT()
  const { locale } = useLocale()
  const stats = [
    { value: hobbies.length, label: hero.hobbies },
    { value: letterboxd.stats.films, label: hero.films },
    { value: booksRead, label: hero.books },
  ]
  return (
    <section id="inicio" aria-labelledby="hero-title" className="flex flex-col gap-8 pt-6 pb-2 md:pt-12">
      <div className="flex flex-col gap-4">
        <p className="text-sm font-medium text-accent-ink">{hero.kicker(site.name)}</p>
        <h1 id="hero-title" className="max-w-[18ch] text-4xl tracking-[-0.01em] md:text-6xl">
          {hero.title}
        </h1>
        <p className="max-w-[56ch] text-lg text-pretty text-ink-muted">{hero.intro}</p>
      </div>
      <dl className="flex flex-wrap gap-x-8 gap-y-3">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-row-reverse items-baseline justify-end gap-2">
            <dt className="text-sm text-ink-muted">{s.label}</dt>
            <dd className="font-display text-3xl font-semibold tabular-nums">{s.value.toLocaleString(locale)}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function Footer() {
  const t = useT()
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-ink-muted md:flex-row md:items-center md:justify-between md:px-8">
        <p>© {year} {site.name}</p>
        <p>
          {t.footer.sources}{' '}
          <a href={site.links.github} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink">
            GitHub
            <span className="sr-only"> {t.newTab}</span>
          </a>
        </p>
      </div>
    </footer>
  )
}
