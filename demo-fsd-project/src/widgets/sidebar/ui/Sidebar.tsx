import { Link } from 'react-router-dom'
import { ROUTES } from '@/shared/config/routes'
import { cn } from '@/shared/lib/cn'

interface SidebarProps {
  currentRoute?: string
}

export function Sidebar({ currentRoute }: SidebarProps) {
  const navItems = [
    { label: 'Home', href: ROUTES.HOME, icon: '🏠' },
    { label: 'Dashboard', href: ROUTES.DASHBOARD, icon: '📊' },
  ]

  return (
    <aside className="w-64 bg-[var(--color-surface)] border-r border-[var(--color-border)] p-[var(--spacing-lg)]">
      <nav className="flex flex-col gap-[var(--spacing-md)]">
        <h2 className="text-[var(--font-size-sm)] font-[var(--font-weight-semibold)] text-[var(--color-text-secondary)] uppercase">
          Navigation
        </h2>
        {navItems.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className={cn(
              'flex items-center gap-[var(--spacing-md)] px-[var(--spacing-md)] py-[var(--spacing-sm)] rounded-[var(--radius-md)] transition-colors',
              currentRoute === item.href
                ? 'bg-[var(--color-primary-light)] text-[var(--color-primary)]'
                : 'text-[var(--color-text-primary)] hover:bg-[var(--color-surface-alt)]',
            )}
          >
            <span className="text-[var(--font-size-lg)]">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-[var(--spacing-2xl)] pt-[var(--spacing-lg)] border-t border-[var(--color-border)]">
        <h3 className="text-[var(--font-size-sm)] font-[var(--font-weight-semibold)] text-[var(--color-text-secondary)] uppercase mb-[var(--spacing-md)]">
          Info
        </h3>
        <div className="text-[var(--font-size-xs)] text-[var(--color-text-secondary)] space-y-[var(--spacing-sm)]">
          <p>
            <strong>Architecture:</strong> Feature-Sliced Design
          </p>
          <p>
            <strong>Stack:</strong> React 18 + TypeScript + Vite
          </p>
          <p>
            <strong>UI:</strong> Custom components with CSS custom properties
          </p>
        </div>
      </div>
    </aside>
  )
}
