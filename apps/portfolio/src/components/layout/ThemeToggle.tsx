import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@personal/shared/hooks/use-theme'
import { IconButton } from '@personal/shared/components/icon-button'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'

  return (
    <IconButton label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'} onClick={toggle}>
      {isDark ? <Sun aria-hidden className="size-4" /> : <Moon aria-hidden className="size-4" />}
    </IconButton>
  )
}
