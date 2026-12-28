import { Link } from 'react-router'
import { formatMoney } from '../common/format.ts'
import ProductImage from './ProductImage.tsx'
import type { Product } from './types.ts'

interface AdminProductTableProps {
  products: Product[]
  changingId: number | null
  onSetActive: (product: Product, active: boolean) => void
}

function AdminProductTable({ products, changingId, onSetActive }: AdminProductTableProps) {
  return (
    <div className="table-wrap">
      <table className="table-static">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Shop</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td className="product-name-cell">
                <div>
                  <ProductImage url={product.imageUrl} alt="" />
                  <Link to={`/admin/products/${product.id}`}>{product.name}</Link>
                </div>
              </td>
              <td>{product.category.name}</td>
              <td>{formatMoney(product.price)}</td>
              <td className={product.stock === 0 ? 'stock-out' : undefined}>{product.stock}</td>
              <td>{product.active ? 'Visible' : <span className="stock-out">Hidden</span>}</td>
              <td>
                <button
                  type="button"
                  className="btn-ghost"
                  aria-label={`${product.active ? 'Hide' : 'Show'} ${product.name}`}
                  disabled={changingId === product.id}
                  onClick={() => onSetActive(product, !product.active)}
                >
                  {product.active ? 'Hide' : 'Show'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AdminProductTable
