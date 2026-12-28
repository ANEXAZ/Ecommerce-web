import { useState } from 'react'
import type { ChangeEvent, ReactNode, SubmitEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { useCategories } from '../categories/categoriesApi.ts'
import { ApiError } from '../common/apiRequest.ts'
import { errorMessage } from '../common/errorMessage.ts'
import LoadError from '../common/LoadError.tsx'
import StatusBanner from '../common/StatusBanner.tsx'
import ProductImage from './ProductImage.tsx'
import './products.css'
import type { Product, ProductInput } from './types.ts'

interface FieldProps {
  label: string
  error?: string
  children: ReactNode
}

function Field({ label, error, children }: FieldProps) {
  return (
    <label>
      {label}
      {children}
      {error && <span className="field-error">{error}</span>}
    </label>
  )
}

interface ProductFormProps {
  /** Leave out to add a new product. */
  product?: Product
  onSave: (input: ProductInput) => Promise<void>
}

function ProductForm({ product, onSave }: ProductFormProps) {
  const navigate = useNavigate()
  const { data: categories, errorStatus, retry } = useCategories()
  const [form, setForm] = useState({
    name: product?.name ?? '',
    description: product?.description ?? '',
    price: product ? String(product.price) : '',
    stock: product ? String(product.stock) : '',
    categoryId: product ? String(product.category.id) : '',
    imageUrl: product?.imageUrl ?? '',
  })
  const [active, setActive] = useState(product?.active ?? true)
  const [error, setError] = useState<ApiError | null>(null)
  const [saving, setSaving] = useState(false)

  if (errorStatus !== undefined) {
    return <LoadError message="Categories could not be loaded." onRetry={retry} />
  }
  if (!categories) return <p className="message delayed">Loading…</p>
  if (categories.length === 0) {
    return (
      <div className="message">
        <p>A product needs a category, and there are none yet.</p>
        <Link to="/admin/categories">Add a category</Link>
      </div>
    )
  }

  function updateField(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    setError(null)
    try {
      await onSave({
        name: form.name.trim(),
        description: form.description.trim(),
        price: Number(form.price),
        stock: Number(form.stock),
        categoryId: Number(form.categoryId),
        imageUrl: form.imageUrl.trim() || null,
        active,
      })
      await navigate('/admin/products', { state: { message: `Saved ${form.name.trim()}` } })
    } catch (cause) {
      setError(cause instanceof ApiError ? cause : new ApiError(errorMessage(cause, 'The product could not be saved')))
      setSaving(false)
    }
  }

  const fieldErrors = error?.fieldErrors ?? {}

  return (
    <>
      <StatusBanner status={error && { type: 'error', message: error.message }} />
      <form className="panel product-form" onSubmit={handleSubmit}>
        <div className="stack">
          <Field label="Name" error={fieldErrors.name}>
            <input name="name" required maxLength={150} value={form.name} onChange={updateField} />
          </Field>
          <Field label="Description" error={fieldErrors.description}>
            <textarea
              name="description"
              required
              maxLength={2000}
              rows={6}
              value={form.description}
              onChange={updateField}
            />
          </Field>
          <div className="field-row">
            <Field label="Price (EGP)" error={fieldErrors.price}>
              <input
                name="price"
                type="number"
                required
                min="0.01"
                step="0.01"
                value={form.price}
                onChange={updateField}
              />
            </Field>
            <Field label="Stock" error={fieldErrors.stock}>
              <input name="stock" type="number" required min="0" value={form.stock} onChange={updateField} />
            </Field>
          </div>
          <Field label="Category" error={fieldErrors.categoryId}>
            <select name="categoryId" required value={form.categoryId} onChange={updateField}>
              <option value="">Choose a category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </Field>
          <label className="checkbox">
            <input type="checkbox" checked={active} onChange={(event) => setActive(event.target.checked)} />
            Show in the shop
          </label>
        </div>
        <div className="stack">
          <Field label="Image link (optional)" error={fieldErrors.imageUrl}>
            <input
              name="imageUrl"
              type="url"
              maxLength={500}
              placeholder="https://"
              value={form.imageUrl}
              onChange={updateField}
            />
          </Field>
          <ProductImage url={form.imageUrl.trim() || null} alt="Preview" />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? 'Saving…' : 'Save product'}
          </button>
          <Link to="/admin/products" className="btn-ghost">
            Cancel
          </Link>
        </div>
      </form>
    </>
  )
}

export default ProductForm
