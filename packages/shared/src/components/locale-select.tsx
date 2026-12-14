import { useLocale } from '../hooks/use-locale'
import { isLocale, localeNames, locales, localeShortNames, type Locale } from '../lib/i18n'
import { cn } from '../lib/utils'
import { useLook, type Look } from './ui-provider'

/** Nome acessível do seletor, no idioma atual. */
const defaultLabels: Record<Locale, string> = {
  'pt-BR': 'Idioma',
  'pt-PT': 'Idioma',
  en: 'Language',
}

/** Mesma altura e borda do botão de tema (IconButton outline) de cada look. */
const looks: Record<Look, string> = {
  square:
    'border border-line bg-surface px-3 font-mono text-xs text-ink-muted transition-colors duration-150 ease-out hover:border-accent hover:text-accent-ink',
  rounded:
    'rounded-full border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors duration-150 hover:border-line-strong hover:bg-surface-2',
}

interface LocaleSelectProps {
  look?: Look
  className?: string
  /** Nome acessível; por padrão "Idioma" / "Language", no idioma atual. */
  label?: string
}

/**
 * Seletor de idioma (pt-BR, pt-PT, en). Um <select> nativo, invisível, cobre o botão:
 * a lista é a do sistema (boa no celular e no teclado) e o botão mostra só o código.
 * A escolha fica no localStorage e no lang do <html> (ver useLocale).
 */
export function LocaleSelect({ look, className, label }: LocaleSelectProps) {
  const resolved = useLook(look)
  const { locale, setLocale } = useLocale()
  const name = label ?? defaultLabels[locale]

  return (
    <span
      data-slot="locale-select"
      className={cn(
        'relative inline-flex min-h-11 shrink-0 items-center gap-1.5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-accent',
        looks[resolved],
        className,
      )}
    >
      <GlobeIcon />
      <span aria-hidden>{localeShortNames[locale]}</span>
      <ChevronIcon />
      <select
        aria-label={name}
        value={locale}
        onChange={(event) => isLocale(event.target.value) && setLocale(event.target.value)}
        className="absolute inset-0 size-full cursor-pointer appearance-none opacity-0 outline-none"
      >
        {locales.map((l) => (
          <option key={l} value={l} lang={l}>
            {localeNames[l]}
          </option>
        ))}
      </select>
    </span>
  )
}

/* Ícones desenhados aqui (o pacote não depende de uma biblioteca de ícones); traço de 1.75, como os Lucide. */

function GlobeIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18" />
    </svg>
  )
}

function ChevronIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-3.5 shrink-0 opacity-70">
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}
