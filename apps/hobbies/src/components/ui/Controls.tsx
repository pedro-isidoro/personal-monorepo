import { Search, X } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { Empty, EmptyDescription, EmptyTitle } from '@personal/shared/components/empty'
import { Input } from '@personal/shared/components/input'
import { Label } from '@personal/shared/components/label'
import { useT } from '../../i18n'
import { NativeSelect, NativeSelectOption } from './native-select'
import { ToggleGroup, ToggleGroupItem } from './toggle-group'

/* ---------- Busca com rótulo visível ---------- */

interface SearchFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  hint?: string
}

export function SearchField({ label, value, onChange, hint }: SearchFieldProps) {
  const id = useId()
  const t = useT()
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink-muted" />
        <Input
          id={id}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={hint}
          autoComplete="off"
          className="pr-11 pl-10 [&::-webkit-search-cancel-button]:hidden"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label={t.clearSearch}
            className="absolute top-1/2 right-1 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted hover:bg-surface-2 hover:text-ink"
          >
            <X aria-hidden className="size-4" />
          </button>
        )}
      </div>
    </div>
  )
}

/* ---------- Seleção nativa com rótulo ---------- */

interface SelectFieldProps<T extends string> {
  label: string
  value: T
  onChange: (value: T) => void
  options: { value: T; label: string }[]
}

export function SelectField<T extends string>({ label, value, onChange, options }: SelectFieldProps<T>) {
  const id = useId()
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <NativeSelect id={id} value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map((o) => (
          <NativeSelectOption key={o.value} value={o.value}>
            {o.label}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </div>
  )
}

/* ---------- Grupo de chips (filtro rápido) ---------- */

interface ChipGroupProps<T extends string> {
  label: string
  value: T
  onChange: (value: T) => void
  options: { value: T; label: string; count?: number }[]
  hideLabel?: boolean
}

export function ChipGroup<T extends string>({ label, value, onChange, options, hideLabel }: ChipGroupProps<T>) {
  const id = useId()
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <span id={id} className={hideLabel ? 'sr-only' : 'text-sm font-medium'}>
        {label}
      </span>
      {/* Rolagem horizontal própria no celular, sem estourar a página. */}
      <ToggleGroup
        type="single"
        aria-labelledby={id}
        value={value}
        // Clicar no chip já ativo não o desliga: sempre há um filtro escolhido.
        onValueChange={(next) => next && onChange(next as T)}
        className="-mx-5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
      >
        {options.map((o) => (
          <ToggleGroupItem key={o.value} value={o.value}>
            {o.label}
            {o.count !== undefined && <span className="text-xs tabular-nums">{o.count}</span>}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}

/* ---------- Estado vazio ---------- */

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <Empty>
      <EmptyTitle>{title}</EmptyTitle>
      {children && <EmptyDescription>{children}</EmptyDescription>}
    </Empty>
  )
}

/* ---------- Pequenos pedaços ---------- */

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h3 className="text-lg md:text-xl">{children}</h3>
}

export function ResultCount({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm text-ink-muted" aria-live="polite">
      {children}
    </p>
  )
}
