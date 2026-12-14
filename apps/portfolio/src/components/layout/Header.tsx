import { Menu, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { profile } from '../../content/profile'
import { getSections, sectionIds } from '../../content/sections'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useT } from '../../i18n'
import { IconButton } from '@personal/shared/components/icon-button'
import { LocaleSelect } from '@personal/shared/components/locale-select'
import { ThemeToggle } from './ThemeToggle'

const ids = [...sectionIds]

export function Header() {
  const active = useActiveSection(ids)
  const t = useT()
  const sections = getSections(t)
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLElement>(null)

  // Esc fecha o menu e devolve o foco ao botão.
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    panelRef.current?.querySelector('a')?.focus()
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 md:px-8">
        <a href="#inicio" className="group flex min-h-11 min-w-11 items-center gap-3" aria-label={t.header.home(profile.name)}>
          <span className="grid size-8 place-items-center border border-accent font-display text-sm font-semibold text-accent-ink">
            {profile.monogram}
          </span>
          <span className="hidden font-mono text-sm text-ink-muted transition-colors group-hover:text-ink md:inline">
            {profile.handle}/
          </span>
        </a>

        <nav aria-label={t.header.sectionsNav} className="ml-auto hidden lg:block">
          <ul className="flex items-center">
            {sections.map((s) => {
              const isActive = active === s.id
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative flex h-16 items-center px-3 font-mono text-xs transition-colors duration-150 ${
                      isActive ? 'text-accent-ink' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {s.nav}
                    <span
                      aria-hidden
                      className={`absolute inset-x-3 -bottom-px h-px bg-accent transition-opacity duration-150 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <LocaleSelect look="square" />
          <ThemeToggle />
          <IconButton
            ref={toggleRef}
            className="lg:hidden"
            label={open ? t.header.closeMenu : t.header.openMenu}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden className="size-4" /> : <Menu aria-hidden className="size-4" />}
          </IconButton>
        </div>
      </div>

      {open && (
        <nav
          ref={panelRef}
          id={menuId}
          aria-label={t.header.sectionsNav}
          className="border-t border-line bg-surface lg:hidden motion-safe:animate-[menu-in_150ms_var(--ease-out-soft)]"
        >
          <ul className="mx-auto max-w-6xl divide-y divide-line px-4 md:px-8">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === s.id ? 'location' : undefined}
                  className={`flex min-h-12 items-center font-mono text-sm ${
                    active === s.id ? 'text-accent-ink' : 'text-ink-muted'
                  }`}
                >
                  {s.path}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
