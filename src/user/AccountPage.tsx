import RequireUser from './RequireUser.tsx'
import './user.css'

function AccountPage() {
  return (
    <RequireUser>
      {(user) => (
        <div className="auth-page">
          <title>Your account</title>
          <h1>Your account</h1>
          <dl className="panel account-details">
            <dt>Name</dt>
            <dd>{user.name}</dd>
            <dt>Email</dt>
            <dd>{user.email}</dd>
          </dl>
        </div>
      )}
    </RequireUser>
  )
}

export default AccountPage
