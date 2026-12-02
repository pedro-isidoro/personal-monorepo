import { Link } from 'react-router'

export interface PathTab<T extends string> {
  value: T
  label: string
  count?: number
}

interface PathTabsProps<T extends string> {
  label: string
  value: T
  options: PathTab<T>[]
  /** Caminho de cada aba: o filtro principal vive na URL. */
  to: (value: T) => string
  /** Recuo lateral da página no celular, para a faixa rolar até a borda: 4 (1rem) ou 5 (1.25rem). */
  gutter?: 4 | 5
}

const gutters = { 4: '-mx-4 px-4', 5: '-mx-5 px-5' }

/** Filtro principal em abas: cada aba é um link, e o "voltar" do navegador desfaz a troca. */
export function PathTabs<T extends string>({ label, value, options, to, gutter = 4 }: PathTabsProps<T>) {
  return (
    <nav aria-label={label} className={`${gutters[gutter]} overflow-x-auto [scrollbar-width:none] md:mx-0 md:px-0`}>
      <ul className="flex min-w-max gap-1 border-b border-line">
        {options.map((o) => {
          const active = o.value === value
          return (
            <li key={o.value}>
              <Link
                to={to(o.value)}
                aria-current={active ? 'page' : undefined}
                className={`-mb-px inline-flex min-h-11 items-center gap-2 border-b-2 px-3 text-sm font-medium transition-colors duration-150 ${
                  active ? 'border-accent text-ink' : 'border-transparent text-ink-muted hover:text-ink'
                }`}
              >
                {o.label}
                {o.count !== undefined && <span className="text-xs tabular-nums opacity-70">{o.count}</span>}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
