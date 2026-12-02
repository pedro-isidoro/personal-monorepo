import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import { hobbies } from '../../data/hobbies'
import { site } from '../../data/site'
import { useTheme } from '@personal/shared/hooks/use-theme'
import { books, shelfState } from '../../lib/books'
import { letterboxd } from '../../data/letterboxd'
import { Button } from '@personal/shared/components/button'
import { IconButton } from '@personal/shared/components/icon-button'

const year = new Date().getFullYear()
const booksRead = books.filter((b) => shelfState(b) === 'lido').length

export function Header() {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
      <a href="#inicio" className="flex min-h-11 items-center gap-3 rounded-full pr-2">
        <img src={site.avatar.src} alt="" className="size-9 rounded-full border border-line bg-surface object-cover" />
        <span className="font-display font-semibold whitespace-nowrap">{site.name}</span>
      </a>
      <div className="flex items-center gap-2">
        <Button asChild variant="ghost">
          <a href={site.links.portfolio} target="_blank" rel="noreferrer">
            <span className="sm:hidden">Portfólio</span>
            <span className="hidden sm:inline">Ver portfólio</span>
            <ArrowUpRight aria-hidden className="size-4" />
            <span className="sr-only">(abre em nova aba)</span>
          </a>
        </Button>
        <IconButton label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'} onClick={toggle}>
          {isDark ? <Sun aria-hidden className="size-4" /> : <Moon aria-hidden className="size-4" />}
        </IconButton>
      </div>
    </header>
  )
}

export function Hero() {
  const stats = [
    { value: hobbies.length, label: 'hobbies' },
    { value: letterboxd.stats[0].value, label: 'filmes assistidos' },
    { value: booksRead, label: 'livros lidos' },
  ]
  return (
    <section id="inicio" aria-labelledby="hero-title" className="flex flex-col gap-8 pt-6 pb-2 md:pt-12">
      <div className="flex flex-col gap-4">
        <p className="text-sm font-medium text-accent-ink">Hobbies de {site.name}</p>
        <h1 id="hero-title" className="max-w-[18ch] text-4xl tracking-[-0.01em] md:text-6xl">
          O que me move fora do código.
        </h1>
        <p className="max-w-[56ch] text-lg text-pretty text-ink-muted">{site.intro}</p>
      </div>
      <dl className="flex flex-wrap gap-x-8 gap-y-3">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-row-reverse items-baseline justify-end gap-2">
            <dt className="text-sm text-ink-muted">{s.label}</dt>
            <dd className="font-display text-3xl font-semibold tabular-nums">{s.value.toLocaleString('pt-BR')}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-ink-muted md:flex-row md:items-center md:justify-between md:px-8">
        <p>© {year} {site.name}</p>
        <p>
          Livros do BYOL · Looks do BYOS · Filmes do Letterboxd ·{' '}
          <a href={site.links.github} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink">
            GitHub
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </p>
      </div>
    </footer>
  )
}
