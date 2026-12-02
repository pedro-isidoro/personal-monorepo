import type { ReactNode } from 'react'

/**
 * Esquema genérico apps/ → packages/ → API. Feito em HTML (não SVG) para que o
 * texto nunca encolha abaixo de 12px em telas pequenas.
 */
function Node({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return (
    <div
      className={`border px-2 py-2 text-center text-xs ${
        accent ? 'border-accent bg-accent-soft text-accent-ink' : 'border-line-strong bg-surface text-ink'
      }`}
    >
      {children}
    </div>
  )
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="relative border border-dashed border-line-strong p-3 pt-6">
      <span className="absolute -top-2.5 left-3 bg-surface px-2 text-xs text-accent-ink">{label}</span>
      {children}
    </div>
  )
}

function Edge({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 pt-1 pb-4 pl-6 text-xs text-ink-muted">
      <span aria-hidden className="flex flex-col items-center">
        <span className="h-6 w-px bg-accent" />
        <span className="size-0 border-x-4 border-t-[5px] border-x-transparent border-t-accent" />
      </span>
      <span>{label}</span>
    </div>
  )
}

export function MonorepoDiagram() {
  return (
    <figure className="panel ticks p-4 font-mono md:p-4" aria-labelledby="diagram-caption">
      <div className="mb-4 flex items-center justify-between text-xs text-ink-muted">
        <span>monorepo/</span>
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-1.5 rounded-full bg-ok" />
          esquema
        </span>
      </div>

      <Group label="apps/">
        <div className="grid grid-cols-3 gap-2">
          <Node>PWA</Node>
          <Node>PWA</Node>
          <Node>PWA</Node>
        </div>
        <p className="mt-2 text-xs text-ink-muted">Vite · React · TS · Router</p>
      </Group>

      <div className="grid grid-cols-2">
        <Edge label="import · props" />
        <Edge label="axios · token" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Group label="packages/">
          <Node accent>componentes reutilizáveis</Node>
        </Group>
        <Group label="api/">
          <Node>REST</Node>
          <p className="mt-2 text-xs text-ink-muted">GET POST PUT PATCH DELETE</p>
        </Group>
      </div>

      <figcaption id="diagram-caption" className="mt-4 border-t border-line pt-3 text-xs text-ink-muted">
        Esquema ilustrativo do padrão de trabalho — não representa a estrutura interna de nenhuma empresa.
      </figcaption>
    </figure>
  )
}
