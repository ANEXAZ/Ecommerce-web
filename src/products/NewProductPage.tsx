import ProductForm from './ProductForm.tsx'
import { createProduct } from './productsApi.ts'

function NewProductPage() {
  return (
    <div className="app-shell">
      <title>Add product</title>
      <h1>Add product</h1>
      <ProductForm onSave={createProduct} />
    </div>
  )
}

export default NewProductPage
