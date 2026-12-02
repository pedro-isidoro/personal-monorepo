import { Shirt } from 'lucide-react'
import type { Framing } from '../../data/types'
import { framingStyle } from '../../lib/wardrobe'

interface FramedImageProps {
  src?: string
  framing?: Framing
  alt?: string
  className?: string
}

/** Foto com o enquadramento salvo no BYOS. O recorte fica no contêiner. */
export function FramedImage({ src, framing, alt = '', className = '' }: FramedImageProps) {
  return (
    <span className={`relative block overflow-hidden bg-surface-2 ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          style={framingStyle(framing)}
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <Shirt aria-hidden className="absolute top-1/2 left-1/2 size-6 -translate-1/2 text-ink-muted" />
      )}
    </span>
  )
}
