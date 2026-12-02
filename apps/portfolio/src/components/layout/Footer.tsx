import { FileDown } from 'lucide-react'
import { profile } from '../../content/profile'
import { site } from '../../content/site.config'
import { Button } from '@personal/shared/components/button'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 font-mono text-xs text-ink-muted md:flex-row md:items-center md:justify-between md:px-8">
        <p>
          © {year} {profile.name} · React, TypeScript e Tailwind CSS
        </p>
        <Button asChild variant="ghost" className="-ml-4 self-start md:ml-0">
          <a href={site.resume.url} download={site.resume.downloadName}>
            <FileDown aria-hidden className="size-4" />
            Baixar currículo (PDF)
          </a>
        </Button>
      </div>
    </footer>
  )
}
