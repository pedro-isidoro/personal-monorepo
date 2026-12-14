import type { Locale } from '@personal/shared/lib/i18n'
import { site } from './site.config'

/**
 * PDF do currículo por idioma, em public/. O pt-BR é o oficial (public/Profile.pdf).
 * Para publicar outro idioma, basta colocar o arquivo em public/ com o nome abaixo e gerar o build de novo.
 */
export const resumeFiles: Record<Locale, string> = {
  'pt-BR': site.resume.url,
  'pt-PT': '/Profile-pt-PT.pdf',
  en: '/Profile-en.pdf',
}

export interface Resume {
  url: string
  downloadName: string
  /** true quando o PDF deste idioma não está em public/ e o do pt-BR é usado no lugar. */
  fallback: boolean
}

/**
 * PDFs presentes em public/ no momento do build (lista gerada no vite.config.ts).
 * Fora do Vite (ou se a lista não vier), só o pt-BR é considerado disponível.
 */
const available: readonly string[] = typeof __RESUME_FILES__ === 'undefined' ? [site.resume.url] : __RESUME_FILES__

export function resumeFor(locale: Locale, downloadName: string, files: readonly string[] = available): Resume {
  const url = resumeFiles[locale]
  if (url === site.resume.url || files.includes(url)) return { url, downloadName, fallback: false }
  return { url: site.resume.url, downloadName: site.resume.downloadName, fallback: true }
}
