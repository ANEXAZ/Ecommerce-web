import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import './admin.css'
import Icon from './Icon.tsx'

function AdminLayout() {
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
      </header>
      <main className="admin-main">
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  )
}

export default AdminLayout
