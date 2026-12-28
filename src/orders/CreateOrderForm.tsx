import { useState } from 'react'
import type { ChangeEvent, SubmitEvent } from 'react'
import { errorMessage } from '../common/errorMessage.ts'
import type { ShowStatus } from '../common/types.ts'
import { createOrder } from './ordersApi.ts'
import type { NewOrder, Order } from './types.ts'

const emptyForm: Record<keyof NewOrder, string> = {
  customerName: '',
  productName: '',
  price: '',
  quantity: '',
}

interface CreateOrderFormProps {
  onCreated: (order: Order) => Promise<void>
  showStatus: ShowStatus
}

function CreateOrderForm({ onCreated, showStatus }: CreateOrderFormProps) {
  const [form, setForm] = useState(emptyForm)
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)

  function updateField(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError('')

    const customerName = form.customerName.trim()
    const productName = form.productName.trim()
    const price = Number(form.price)
    const quantity = Number(form.quantity)

    if (!customerName || !productName) {
      setFormError('Customer and product are required.')
      return
    }
    if (!Number.isFinite(price) || price < 0) {
      setFormError('Enter a valid price.')
      return
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      setFormError('Quantity must be a whole number of at least 1.')
      return
    }

    setSaving(true)
    try {
      const created = await createOrder({ customerName, productName, price, quantity })
      setForm(emptyForm)
      await onCreated(created)
    } catch (error) {
      showStatus('error', errorMessage(error, 'Could not create order'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="panel" aria-labelledby="create-heading">
      <h2 id="create-heading">Create order</h2>
      <p className="muted">New tickets go to the API, then show up in the list.</p>
      <form className="stack" onSubmit={handleSubmit}>
        <label>
          Customer
          <input
            name="customerName"
            autoComplete="name"
            placeholder="Ada Lovelace"
            value={form.customerName}
            onChange={updateField}
          />
        </label>
        <label>
          Product
          <input
            name="productName"
            placeholder="Mechanical keyboard"
            value={form.productName}
            onChange={updateField}
          />
        </label>
        <div className="field-row">
          <label>
            Price
            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              placeholder="49.00"
              value={form.price}
              onChange={updateField}
            />
          </label>
          <label>
            Quantity
            <input
              name="quantity"
              type="number"
              min="1"
              step="1"
              placeholder="1"
              value={form.quantity}
              onChange={updateField}
            />
          </label>
        </div>
        {formError && <p className="field-error">{formError}</p>}
        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? 'Saving…' : 'Create order'}
        </button>
      </form>
    </section>
  )
}

export default CreateOrderForm
