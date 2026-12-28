import { createBrowserRouter, Navigate } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Layout from './common/Layout.tsx'
import NotFoundPage from './common/NotFoundPage.tsx'
import OrdersPage from './orders/OrdersPage.tsx'
import ProductPage from './products/ProductPage.tsx'
import ProductsPage from './products/ProductsPage.tsx'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/products" replace /> },
      { path: 'products', element: <ProductsPage /> },
      { path: 'products/:slug', element: <ProductPage /> },
      { path: 'admin/orders', element: <OrdersPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
