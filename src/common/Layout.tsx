import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'

function Layout() {
  return (
    <div className="shop">
      <header className="site-header">
        <Link to="/products" className="site-name">
          Ecommerce
        </Link>
        <nav className="site-nav" aria-label="Main">
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/admin">Admin</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  )
}

export default Layout
