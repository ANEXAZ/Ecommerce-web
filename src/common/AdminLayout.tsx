import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import LogOutButton from '../user/LogOutButton.tsx'
import type { User } from '../user/types.ts'
import './admin.css'
import Icon from './Icon.tsx'

interface AdminLayoutProps {
  user: User
}

function AdminLayout({ user }: AdminLayoutProps) {
  return (
    <div className="admin">
      <header className="admin-sidebar">
        <Link to="/admin" className="admin-brand">
          Ecommerce <span>Admin</span>
        </Link>
        <nav className="admin-nav" aria-label="Admin">
          <NavLink to="/admin/products">
            <Icon name="box" />
            Products
          </NavLink>
          <NavLink to="/admin/categories">
            <Icon name="tag" />
            Categories
          </NavLink>
          <NavLink to="/admin/orders">
            <Icon name="receipt" />
            Orders
          </NavLink>
        </nav>
        <Link to="/products" className="admin-shop-link">
          <Icon name="store" />
          View shop
        </Link>
        <div className="admin-user">
          <Link to="/account" className="user-name" aria-label={`Your account, ${user.name}`}>
            {user.name}
          </Link>
          <LogOutButton />
        </div>
      </header>
      <main className="admin-main">
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  )
}

export default AdminLayout
