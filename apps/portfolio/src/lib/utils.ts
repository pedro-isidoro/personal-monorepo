import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Tamanhos de texto próprios do tema (text-h2 etc.): sem isso o tailwind-merge os trata como cor.
const twMerge = extendTailwindMerge({ extend: { theme: { text: ['h3', 'h2', 'display', 'display-lg'] } } })

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
