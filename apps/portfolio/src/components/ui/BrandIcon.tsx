/**
 * Ícones de marca desenhados à mão (a lucide-react 1.x removeu ícones de marcas).
 * Traço de 1.75 para combinar com os ícones Lucide.
 */
type Brand = 'github' | 'linkedin' | 'whatsapp'

export function BrandIcon({ brand, className = 'size-4' }: { brand: Brand; className?: string }) {
  const common = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }

  if (brand === 'linkedin') {
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M8 10.5V16.5" />
        <path d="M8 7.5V7.51" />
        <path d="M12 16.5V10.5" />
        <path d="M12 13.25C12 11.73 13.12 10.5 14.5 10.5S17 11.73 17 13.25V16.5" />
      </svg>
    )
  }

  if (brand === 'whatsapp') {
    return (
      <svg {...common}>
        <path d="M3.5 20.5L4.8 16.6A8.5 8.5 0 1 1 7.6 19.3L3.5 20.5Z" />
        <path d="M9 8.6C9 8.3 9.3 8 9.6 8H10.1L11 10.1L10.3 10.9C10.8 12 11.9 13.1 13.1 13.7L13.9 13L16 13.9V14.4C16 14.7 15.7 15 15.4 15C11.9 15 9 12.1 9 8.6Z" />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <path d="M9 19C4.7 20.4 4.7 16.5 3 16" />
      <path d="M15 22V18.1A3.4 3.4 0 0 0 14 15.5C17.1 15.2 20.4 14 20.4 8.5A5.4 5.4 0 0 0 19 4.8 5 5 0 0 0 18.9 1S17.7.7 15 2.5A13.4 13.4 0 0 0 9 2.5C6.3.7 5.1 1 5.1 1A5 5 0 0 0 5 4.8 5.4 5.4 0 0 0 3.6 8.5C3.6 14 6.9 15.2 10 15.5A3.4 3.4 0 0 0 9 18.1V22" />
    </svg>
  )
}
