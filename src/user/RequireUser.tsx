import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import LoadError from '../common/LoadError.tsx'
import { useCurrentUser } from './currentUser.ts'
import type { User } from './types.ts'

interface RequireUserProps {
  children: (user: User) => ReactNode
}

/** Sends visitors to log in, and brings them back afterwards. */
function RequireUser({ children }: RequireUserProps) {
  const { user, loading, failed, retry } = useCurrentUser()
  const { pathname, search } = useLocation()

  if (user) return children(user)
  if (loading) return <p className="message delayed">Loading…</p>
  if (failed) return <LoadError message="We could not check your account." onRetry={retry} />
  return <Navigate to="/login" replace state={{ from: pathname + search }} />
}

export default RequireUser
