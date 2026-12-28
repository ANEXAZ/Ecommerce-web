import { useCallback, useState } from 'react'
import { Link, useLocation } from 'react-router'
import DebouncedInput from '../common/DebouncedInput.tsx'
import { errorMessage } from '../common/errorMessage.ts'
import LoadError from '../common/LoadError.tsx'
import PageHeading from '../common/PageHeading.tsx'
import Pagination from '../common/Pagination.tsx'
import StatusBanner from '../common/StatusBanner.tsx'
import type { Status } from '../common/types.ts'
import AdminProductTable from './AdminProductTable.tsx'
import './products.css'
import { setProductActive, useAdminProducts } from './productsApi.ts'
import type { Product } from './types.ts'
import { useProductFilters } from './useProductFilters.ts'

function AdminProductsPage() {
  const { filters, page, setFilters, setPage } = useProductFilters()
  const { data: products, loading, errorStatus, retry: reload } = useAdminProducts(filters, page)
  const [changingId, setChangingId] = useState<number | null>(null)
  const [status, setStatus] = useState<Status | null>(null)
  // The product form leaves a message here after saving.
  const savedMessage = (useLocation().state as { message?: string } | null)?.message

  const setQuery = useCallback((query: string) => setFilters({ query }), [setFilters])

  async function handleSetActive(product: Product, active: boolean) {
    setChangingId(product.id)
    try {
      await setProductActive(product, active)
      setStatus({ type: 'ok', message: `${product.name} is now ${active ? 'visible' : 'hidden'}` })
      reload()
    } catch (error) {
      setStatus({ type: 'error', message: errorMessage(error, 'The product could not be changed') })
    } finally {
      setChangingId(null)
    }
  }

  function renderList() {
    if (errorStatus !== undefined) {
      return <LoadError message="Products could not be loaded." onRetry={reload} />
    }
    if (!products) return <p className="empty delayed">Loading products…</p>
    if (products.content.length === 0) {
      return <p className="empty">{filters.query ? 'No products match your search.' : 'No products yet.'}</p>
    }
    return (
      <div className={loading ? 'is-loading' : undefined}>
        <AdminProductTable products={products.content} changingId={changingId} onSetActive={handleSetActive} />
        <Pagination
          itemName="products"
          page={products.number}
          size={products.size}
          totalPages={products.totalPages}
          totalElements={products.totalElements}
          disabled={loading}
          onPage={setPage}
        />
      </div>
    )
  }

  return (
    <div className="app-shell">
      <title>Manage products</title>
      <PageHeading title="Products" note="Everything in your catalog, including hidden products">
        <Link to="/admin/products/new" className="btn-primary">
          Add product
        </Link>
      </PageHeading>
      <StatusBanner status={status ?? (savedMessage ? { type: 'ok', message: savedMessage } : null)} />
      <section className="panel">
        <div className="search-row">
          <label>
            Search products
            <DebouncedInput type="search" placeholder="Product name" value={filters.query} onChange={setQuery} />
          </label>
        </div>
        {renderList()}
      </section>
    </div>
  )
}

export default AdminProductsPage
