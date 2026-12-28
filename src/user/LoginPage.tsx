import { Link, useLocation } from 'react-router'
import { logIn } from './authApi.ts'
import AuthForm from './AuthForm.tsx'

function LoginPage() {
  const { state } = useLocation()
  return (
    <AuthForm
      title="Log in"
      submitLabel="Log in"
      onSubmit={({ email, password }) => logIn({ email, password })}
    >
      New here?{' '}
      <Link to="/signup" state={state}>
        Sign up
      </Link>
    </AuthForm>
  )
}

export default LoginPage
