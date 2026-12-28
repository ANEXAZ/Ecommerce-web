import { useState } from 'react'
import type { ReactNode, SubmitEvent } from 'react'
import { Navigate, useLocation } from 'react-router'
import { ApiError } from '../common/apiRequest.ts'
import { errorMessage } from '../common/errorMessage.ts'
import Field from '../common/Field.tsx'
import StatusBanner from '../common/StatusBanner.tsx'
import { useCurrentUser } from './currentUser.ts'
import './user.css'
import type { Registration, User } from './types.ts'

interface AuthFormProps {
  title: string
  submitLabel: string
  /** Adds what only a new account needs: a name, and a rule for the password. */
  newAccount?: boolean
  onSubmit: (values: Registration) => Promise<User>
  /** The link to the other form. */
  children: ReactNode
}

function AuthForm({ title, submitLabel, newAccount = false, onSubmit, children }: AuthFormProps) {
  const { user, setUser } = useCurrentUser()
  const { state } = useLocation()
  const from: string | undefined = state?.from
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<ApiError | null>(null)
  const [saving, setSaving] = useState(false)

  if (user) return <Navigate to={from ?? (user.role === 'ADMIN' ? '/admin' : '/products')} replace />

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const value = (name: string) => String(form.get(name) ?? '')
    setSaving(true)
    setError(null)
    try {
      setUser(await onSubmit({ name: value('name'), email: value('email'), password: value('password') }))
    } catch (cause) {
      setError(cause instanceof ApiError ? cause : new ApiError(errorMessage(cause, 'Something went wrong. Try again.')))
      setSaving(false)
    }
  }

  const fieldErrors = error?.fieldErrors ?? {}

  return (
    <div className="auth-page">
      <title>{title}</title>
      <h1>{title}</h1>
      {from && !error && <p className="muted">Log in or sign up to continue.</p>}
      <StatusBanner status={error && { type: 'error', message: error.message }} />
      <form className="panel stack" onSubmit={handleSubmit}>
        {newAccount && (
          <Field label="Name" error={fieldErrors.name}>
            <input name="name" required maxLength={100} autoComplete="name" />
          </Field>
        )}
        <Field label="Email" error={fieldErrors.email}>
          <input name="email" type="email" required maxLength={254} autoComplete="email" />
        </Field>
        <Field label={newAccount ? 'Password (at least 8 characters)' : 'Password'} error={fieldErrors.password}>
          <input
            name="password"
            type={showPassword ? 'text' : 'password'}
            required
            minLength={newAccount ? 8 : undefined}
            maxLength={newAccount ? 72 : 200}
            autoComplete={newAccount ? 'new-password' : 'current-password'}
          />
        </Field>
        {newAccount && (
          <p className="muted">This is a demo store, so choose a password you don't use anywhere else.</p>
        )}
        <label className="checkbox">
          <input type="checkbox" checked={showPassword} onChange={(event) => setShowPassword(event.target.checked)} />
          Show password
        </label>
        <button type="submit" className="btn-primary" disabled={saving}>
          {submitLabel}
        </button>
      </form>
      <p className="muted">{children}</p>
    </div>
  )
}

export default AuthForm
