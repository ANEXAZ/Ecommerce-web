import { useParams } from 'react-router'
import LoadError from '../common/LoadError.tsx'
import NotFoundPage from '../common/NotFoundPage.tsx'
import PageHeading from '../common/PageHeading.tsx'
import ProductForm from './ProductForm.tsx'
import { updateProduct, useAdminProduct } from './productsApi.ts'

function EditProductPage() {
  const { id = '' } = useParams()
  const { data: product, loading, errorStatus, retry } = useAdminProduct(id)

  // Always start the form from fresh data, never from a cached copy.
  if (loading) return <p className="message delayed">Loading product…</p>
  // The API answers 400 when the id in the address isn't a number.
  if (errorStatus === 404 || errorStatus === 400) return <NotFoundPage title="Product not found" />
  if (!product) return <LoadError message="This product could not be loaded." onRetry={retry} />

  return (
    <div className="app-shell">
      <title>{`Edit ${product.name}`}</title>
      <PageHeading title="Edit product" note={product.name} />
      <ProductForm key={product.id} product={product} onSave={(input) => updateProduct(product.id, input)} />
    </div>
  )
}

export default EditProductPage
