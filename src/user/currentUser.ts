import { createContext, useContext } from 'react'
import type { User } from './types.ts'

interface CurrentUser {
  /** Null for a visitor, and until we know. */
  user: User | null
  loading: boolean
  /** True when the server could not tell us who is logged in. */
  failed: boolean
  setUser: (user: User) => void
  retry: () => void
}

export const CurrentUserContext = createContext<CurrentUser | null>(null)

export function useCurrentUser() {
  const currentUser = useContext(CurrentUserContext)
  if (!currentUser) throw new Error('useCurrentUser needs a CurrentUserProvider')
  return currentUser
}
