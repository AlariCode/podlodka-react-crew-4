import { useTheme } from '../model/useTheme'
import { Button } from '@/shared/ui'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()

  const getIcon = () => {
    switch (theme) {
      case 'light':
        return '☀️'
      case 'dark':
        return '🌙'
      case 'auto':
        return '🔄'
      default:
        return '⚙️'
    }
  }

  return (
    <Button
      onClick={toggle}
      variant="secondary"
      size="sm"
      title={`Current theme: ${theme}`}
    >
      {getIcon()}
    </Button>
  )
}
