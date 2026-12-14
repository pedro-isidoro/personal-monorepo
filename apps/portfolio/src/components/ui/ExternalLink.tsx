import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { useT } from '../../i18n'

interface ExternalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  children: ReactNode
}

/** Link para fora do site: nova aba, sem vazar opener, com aviso para leitor de tela. */
export function ExternalLink({ href, children, ...rest }: ExternalLinkProps) {
  const t = useT()
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      <span className="sr-only"> {t.newTab}</span>
    </a>
  )
}
