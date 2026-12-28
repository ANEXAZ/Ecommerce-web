import { Link } from 'react-router'
import { formatMoney } from '../common/format.ts'
import ProductImage from './ProductImage.tsx'
import StockLabel from './StockLabel.tsx'
import type { Product } from './types.ts'

interface ProductCardProps {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/products/${product.slug}`} className="product-card">
      <ProductImage url={product.imageUrl} alt="" />
      <div className="product-card-body">
        <h2>{product.name}</h2>
        <p className="price">{formatMoney(product.price)}</p>
        <StockLabel stock={product.stock} />
      </div>
    </Link>
  )
}

export default ProductCard
