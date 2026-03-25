import { useState } from 'react'
import { useUserStore } from '@/entities/user'
import { fetchUser } from '@/entities/user/api/userApi'
import { loginApi, logoutApi } from '../api/authApi'

export function useAuth() {
  const { setUser, setLoading, setError } = useUserStore()
  const [isAuthenticating, setIsAuthenticating] = useState(false)

  const login = async (email: string, password: string) => {
    setIsAuthenticating(true)
    setError(null)

    try {
      const response = await loginApi({ email, password })
      if (response.success && response.token) {
        const user = await fetchUser('1')
        setUser(user)
      } else {
        setError(response.error || 'Login failed')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setIsAuthenticating(false)
    }
  }

  const logout = async () => {
    setIsAuthenticating(true)
    try {
      await logoutApi()
      setUser(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Logout failed')
    } finally {
      setIsAuthenticating(false)
    }
  }

  return { login, logout, isAuthenticating }
}
