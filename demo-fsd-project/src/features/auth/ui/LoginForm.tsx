import { useState } from 'react'
import { Button, Input, Card } from '@/shared/ui'
import { useAuth } from '../model/useAuth'
import { useUserStore } from '@/entities/user'

export function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const { login, isAuthenticating } = useAuth()
  const { error } = useUserStore()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: typeof errors = {}

    if (!email) newErrors.email = 'Email is required'
    if (!password) newErrors.password = 'Password is required'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setErrors({})
    await login(email, password)
  }

  return (
    <Card title="Login" className="w-full max-w-md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-[var(--spacing-md)]">
        {error && (
          <div className="p-[var(--spacing-md)] bg-[var(--color-danger-light)] border border-[var(--color-danger)] rounded-[var(--radius-md)] text-[var(--color-danger)]">
            {error}
          </div>
        )}

        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          disabled={isAuthenticating}
          placeholder="you@example.com"
        />

        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          disabled={isAuthenticating}
          placeholder="••••••••"
        />

        <Button
          type="submit"
          variant="primary"
          disabled={isAuthenticating}
          className="w-full"
        >
          {isAuthenticating ? 'Logging in...' : 'Login'}
        </Button>

        <p className="text-[var(--font-size-sm)] text-[var(--color-text-secondary)] text-center">
          Demo: use any email and password
        </p>
      </form>
    </Card>
  )
}
