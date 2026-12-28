import { Link } from 'react-router'
import AdminLayout from '../common/AdminLayout.tsx'
import Layout from '../common/Layout.tsx'
import RequireUser from './RequireUser.tsx'

/** Only decides what to show. The API itself refuses admin requests from everyone else. */
function AdminArea() {
  return (
    <RequireUser>
      {(user) =>
        user.role === 'ADMIN' ? (
          <AdminLayout user={user} />
        ) : (
          <Layout>
            <div className="message">
              <title>Admins only</title>
              <h1>This page is for admins</h1>
              <p className="muted">You are logged in as {user.email}.</p>
              <Link to="/products">See all products</Link>
            </div>
          </Layout>
        )
      }
    </RequireUser>
  )
}

export default AdminArea
