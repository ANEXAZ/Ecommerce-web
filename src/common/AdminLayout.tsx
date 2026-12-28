import { NavLink, Outlet } from 'react-router'

function AdminLayout() {
  return (
    <>
      <nav className="admin-nav" aria-label="Admin">
        <NavLink to="/admin/products">Products</NavLink>
        <NavLink to="/admin/categories">Categories</NavLink>
        <NavLink to="/admin/orders">Orders</NavLink>
      </nav>
      <Outlet />
    </>
  )
}

export default AdminLayout
