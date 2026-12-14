import { profile } from '../../content/profile'
import { useT } from '../../i18n'

const year = new Date().getFullYear()

export function Footer() {
  const t = useT()
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-8 text-center font-mono text-xs text-ink-muted md:px-8">
        <p>
          © {year} {profile.name} · {t.footer.builtWith}
        </p>
      </div>
    </footer>
  )
}
