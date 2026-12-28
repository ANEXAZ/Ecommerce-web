import PageHeading from '../common/PageHeading.tsx'
import ProductForm from './ProductForm.tsx'
import { createProduct } from './productsApi.ts'

function NewProductPage() {
  return (
    <div className="app-shell">
      <title>Add product</title>
      <PageHeading title="Add product" />
      <ProductForm onSave={createProduct} />
    </div>
  )
}

export default NewProductPage
