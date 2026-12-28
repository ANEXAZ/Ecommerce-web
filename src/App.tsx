import { createBrowserRouter, Navigate } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import AdminCategoriesPage from './categories/AdminCategoriesPage.tsx'
import Layout from './common/Layout.tsx'
import NotFoundPage from './common/NotFoundPage.tsx'
import OrdersPage from './orders/OrdersPage.tsx'
import AdminProductsPage from './products/AdminProductsPage.tsx'
import EditProductPage from './products/EditProductPage.tsx'
import NewProductPage from './products/NewProductPage.tsx'
import ProductPage from './products/ProductPage.tsx'
import ProductsPage from './products/ProductsPage.tsx'
import AccountPage from './user/AccountPage.tsx'
import AdminArea from './user/AdminArea.tsx'
import LoginPage from './user/LoginPage.tsx'
import SignUpPage from './user/SignUpPage.tsx'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/products" replace /> },
      { path: 'products', element: <ProductsPage /> },
      { path: 'products/:slug', element: <ProductPage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'signup', element: <SignUpPage /> },
      { path: 'account', element: <AccountPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    path: 'admin',
    element: <AdminArea />,
    children: [
      { index: true, element: <Navigate to="/admin/products" replace /> },
      { path: 'products', element: <AdminProductsPage /> },
      { path: 'products/new', element: <NewProductPage /> },
      { path: 'products/:id', element: <EditProductPage /> },
      { path: 'categories', element: <AdminCategoriesPage /> },
      { path: 'orders', element: <OrdersPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
