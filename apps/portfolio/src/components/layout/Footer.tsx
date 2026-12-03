import { profile } from '../../content/profile'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-8 text-center font-mono text-xs text-ink-muted md:px-8">
        <p>
          © {year} {profile.name} · React, TypeScript e Tailwind CSS
        </p>
      </div>
    </footer>
  )
}
