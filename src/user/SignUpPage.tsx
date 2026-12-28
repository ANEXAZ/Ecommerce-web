import { Link, useLocation } from 'react-router'
import { signUp } from './authApi.ts'
import AuthForm from './AuthForm.tsx'

function SignUpPage() {
  const { state } = useLocation()
  return (
    <AuthForm title="Create your account" submitLabel="Sign up" newAccount onSubmit={signUp}>
      Already have an account?{' '}
      <Link to="/login" state={state}>
        Log in
      </Link>
    </AuthForm>
  )
}

export default SignUpPage
