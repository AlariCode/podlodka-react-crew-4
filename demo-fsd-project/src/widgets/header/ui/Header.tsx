import { Link } from 'react-router-dom'
import { ROUTES } from '@/shared/config/routes'
import { ThemeToggle } from '@/features/theme-toggle'
import { useUserStore } from '@/entities/user'
import { useAuth } from '@/features/auth'
import { UserAvatar } from '@/entities/user'

export function Header() {
  const { user } = useUserStore()
  const { logout } = useAuth()

  return (
    <header className="bg-[var(--color-surface)] border-b border-[var(--color-border)] sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-[var(--spacing-lg)] py-[var(--spacing-md)]">
        <div className="flex items-center justify-between gap-[var(--spacing-lg)]">
          {/* Logo */}
          <Link
            to={ROUTES.HOME}
            className="text-[var(--font-size-xl)] font-[var(--font-weight-bold)] text-[var(--color-primary)]"
          >
            FSD Demo
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-[var(--spacing-lg)]">
            <Link
              to={ROUTES.HOME}
              className="text-[var(--font-size-base)] text-[var(--color-text-primary)] hover:text-[var(--color-primary)] transition-colors"
            >
              Home
            </Link>
            <Link
              to={ROUTES.DASHBOARD}
              className="text-[var(--font-size-base)] text-[var(--color-text-primary)] hover:text-[var(--color-primary)] transition-colors"
            >
              Dashboard
            </Link>
          </nav>

          {/* Right section */}
          <div className="flex items-center gap-[var(--spacing-md)]">
            <ThemeToggle />

            {user ? (
              <div className="flex items-center gap-[var(--spacing-md)]">
                <UserAvatar src={user.avatar} alt={user.name} size="sm" />
                <div className="flex flex-col">
                  <span className="text-[var(--font-size-sm)] font-[var(--font-weight-medium)]">
                    {user.name}
                  </span>
                </div>
                <button
                  onClick={() => logout()}
                  className="text-[var(--font-size-sm)] text-[var(--color-text-secondary)] hover:text-[var(--color-danger)] transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to={ROUTES.HOME}
                className="text-[var(--font-size-sm)] text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] transition-colors"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
