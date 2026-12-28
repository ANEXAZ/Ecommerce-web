import type { ReactNode } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import { useCurrentUser } from '../user/currentUser.ts'
import LogOutButton from '../user/LogOutButton.tsx'

interface LayoutProps {
  /** Shown in place of the current page. */
  children?: ReactNode
}

function Layout({ children }: LayoutProps) {
  const { user, loading } = useCurrentUser()

  return (
    <div className="shop">
      <header className="site-header">
        <Link to="/products" className="site-name">
          Ecommerce
        </Link>
        <nav className="site-nav" aria-label="Main">
          <NavLink to="/products">Products</NavLink>
          {user?.role === 'ADMIN' && <NavLink to="/admin">Admin</NavLink>}
          {user && (
            <>
              <NavLink to="/account" className="user-name" aria-label={`Your account, ${user.name}`}>
                {user.name}
              </NavLink>
              <LogOutButton />
            </>
          )}
          {!user && !loading && (
            <>
              <NavLink to="/login">Log in</NavLink>
              <NavLink to="/signup">Sign up</NavLink>
            </>
          )}
        </nav>
      </header>
      <main>{children ?? <Outlet />}</main>
      <footer className="site-footer">This is a demo store. Nothing here is really for sale.</footer>
      <ScrollRestoration />
    </div>
  )
}

export default Layout
