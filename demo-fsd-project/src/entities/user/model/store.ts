import { createContext, useContext, useState, ReactNode } from 'react'
import { User, UserState } from './types'

interface UserContextType extends UserState {
  setUser: (user: User | null) => void
  setError: (error: string | null) => void
  setLoading: (loading: boolean) => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<UserState>({
    user: null,
    isLoading: false,
    error: null,
  })

  const setUser = (user: User | null) => {
    setState((prev) => ({ ...prev, user, error: null }))
  }

  const setError = (error: string | null) => {
    setState((prev) => ({ ...prev, error }))
  }

  const setLoading = (isLoading: boolean) => {
    setState((prev) => ({ ...prev, isLoading }))
  }

  return (
    <UserContext.Provider
      value={{
        ...state,
        setUser,
        setError,
        setLoading,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}

export function useUserStore() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error('useUserStore must be used within UserProvider')
  }
  return context
}
