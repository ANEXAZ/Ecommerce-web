import Pagination from '../common/Pagination.tsx'
import ProductCard from './ProductCard.tsx'
import ProductFilterBar from './ProductFilterBar.tsx'
import { useCategories, useProducts } from './productsApi.ts'
import './products.css'
import { useProductFilters } from './useProductFilters.ts'

function ProductsPage() {
  const { filters, page, setFilters, setPage } = useProductFilters()
  const { data: categories = [], retry: retryCategories } = useCategories()
  const { data: products, loading, errorStatus, retry } = useProducts(filters, page)

  function handleRetry() {
    retry()
    if (categories.length === 0) retryCategories()
  }

  function renderResults() {
    if (errorStatus !== undefined) {
      return (
        <div className="message" role="alert">
          <p>Products could not be loaded. Check your connection and try again.</p>
          <button type="button" className="btn-primary" onClick={handleRetry}>
            Try again
          </button>
        </div>
      )
    }
    if (!products) return <p className="message">Loading products…</p>
    if (products.content.length === 0) {
      return (
        <div className="message">
          <p>No products match your search.</p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setFilters({ query: '', category: '', minPrice: '', maxPrice: '' })}
          >
            Clear filters
          </button>
        </div>
      )
    }
    return (
      <div className={loading ? 'is-loading' : undefined}>
        <ul className="product-grid">
          {products.content.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
        {products.totalPages > 1 && (
          <Pagination
            itemName="products"
            page={products.number}
            size={products.size}
            totalPages={products.totalPages}
            totalElements={products.totalElements}
            disabled={loading}
            onPage={setPage}
          />
        )}
      </div>
    )
  }

  return (
    <>
      <title>Products</title>
      <h1>Products</h1>
      <ProductFilterBar categories={categories} filters={filters} onChange={setFilters} />
      {renderResults()}
    </>
  )
}

export default ProductsPage
