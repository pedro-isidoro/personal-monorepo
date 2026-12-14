import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@personal/shared/hooks/use-theme'
import { IconButton } from '@personal/shared/components/icon-button'
import { useT } from '../../i18n'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'
  const { theme: labels } = useT()

  return (
    <IconButton label={isDark ? labels.light : labels.dark} onClick={toggle}>
      {isDark ? <Sun aria-hidden className="size-4" /> : <Moon aria-hidden className="size-4" />}
    </IconButton>
  )
}
