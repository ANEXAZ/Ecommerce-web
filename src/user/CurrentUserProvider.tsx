import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { SESSION_ENDED } from '../common/apiFetch.ts'
import { fetchCurrentUser } from './authApi.ts'
import { CurrentUserContext } from './currentUser.ts'
import type { User } from './types.ts'

interface State {
  user: User | null
  loading: boolean
  failed: boolean
}

const known = (user: User | null): State => ({ user, loading: false, failed: false })

function CurrentUserProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>({ user: null, loading: true, failed: false })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    fetchCurrentUser()
      .then((user) => {
        if (!cancelled) setState(known(user))
      })
      .catch(() => {
        if (!cancelled) setState({ user: null, loading: false, failed: true })
      })
    return () => {
      cancelled = true
    }
  }, [attempt])

  useEffect(() => {
    const forgetUser = () => setState(known(null))
    window.addEventListener(SESSION_ENDED, forgetUser)
    return () => window.removeEventListener(SESSION_ENDED, forgetUser)
  }, [])

  const value = useMemo(
    () => ({
      ...state,
      setUser: (user: User) => setState(known(user)),
      retry: () => {
        setState({ user: null, loading: true, failed: false })
        setAttempt((current) => current + 1)
      },
    }),
    [state],
  )

  return <CurrentUserContext value={value}>{children}</CurrentUserContext>
}

export default CurrentUserProvider
