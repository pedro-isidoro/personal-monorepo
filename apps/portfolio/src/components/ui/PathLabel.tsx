interface PathLabelProps {
  /** Ex.: "apps/experiencia" — o último segmento recebe destaque. */
  path: string
  className?: string
}

export function PathLabel({ path, className = '' }: PathLabelProps) {
  const cut = path.replace(/\/$/, '').lastIndexOf('/')
  const head = cut >= 0 ? path.slice(0, cut + 1) : ''
  const tail = cut >= 0 ? path.slice(cut + 1) : path

  return (
    <span className={`inline-flex items-center gap-2 font-mono text-xs tracking-wide ${className}`}>
      <span aria-hidden className="size-1.5 bg-accent" />
      <span className="text-ink-muted">
        {head}
        <span className="text-accent-ink">{tail}</span>
      </span>
    </span>
  )
}
