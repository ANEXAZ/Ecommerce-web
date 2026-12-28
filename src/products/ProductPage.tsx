import { Link, useParams } from 'react-router'
import { formatMoney } from '../common/format.ts'
import NotFoundPage from '../common/NotFoundPage.tsx'
import ProductImage from './ProductImage.tsx'
import { useProduct } from './productsApi.ts'
import './products.css'
import StockLabel from './StockLabel.tsx'

function ProductPage() {
  const { slug = '' } = useParams()
  const { data: product, loading, errorStatus, retry } = useProduct(slug)

  if (loading) return <p className="message">Loading product…</p>
  if (errorStatus === 404) return <NotFoundPage title="Product not found" />
  if (!product) {
    return (
      <div className="message" role="alert">
        <p>This product could not be loaded. Check your connection and try again.</p>
        <button type="button" className="btn-primary" onClick={retry}>
          Try again
        </button>
      </div>
    )
  }

  return (
    <>
      <title>{product.name}</title>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/products">Products</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/products?category=${encodeURIComponent(product.category.slug)}`}>
          {product.category.name}
        </Link>
      </nav>
      <article className="product-detail">
        <ProductImage url={product.imageUrl} alt={product.name} />
        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="price">{formatMoney(product.price)}</p>
          <StockLabel stock={product.stock} />
          <p className="product-description">{product.description}</p>
        </div>
      </article>
    </>
  )
}

export default ProductPage
