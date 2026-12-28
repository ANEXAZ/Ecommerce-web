import { formatDate, formatMoney } from '../common/format.ts'
import type { Order } from './types.ts'

interface OrderDetailsProps {
  order: Order | null
  loading: boolean
  deleting: boolean
  onDelete: (id: number) => void
  onClear: () => void
}

function OrderDetails({ order, loading, deleting, onDelete, onClear }: OrderDetailsProps) {
  return (
    <section className="panel details" aria-labelledby="details-heading">
      <h2 id="details-heading">Order details</h2>
      {loading && <p className="muted">Loading details…</p>}
      {!order && !loading && (
        <p className="empty">Choose an order from the list, or look one up by id.</p>
      )}
      {order && (
        <>
          <dl className="detail-grid">
            <div>
              <dt>Id</dt>
              <dd>{order.id}</dd>
            </div>
            <div>
              <dt>Customer</dt>
              <dd>{order.customerName}</dd>
            </div>
            <div>
              <dt>Product</dt>
              <dd>{order.productName}</dd>
            </div>
            <div>
              <dt>Quantity</dt>
              <dd>{order.quantity}</dd>
            </div>
            <div>
              <dt>Unit price</dt>
              <dd>{formatMoney(order.price)}</dd>
            </div>
            <div>
              <dt>Line total</dt>
              <dd>{formatMoney(order.price * order.quantity)}</dd>
            </div>
            <div>
              <dt>Created</dt>
              <dd>{formatDate(order.createdDate)}</dd>
            </div>
          </dl>
          <div className="detail-actions">
            <button
              type="button"
              className="btn-danger"
              disabled={deleting}
              onClick={() => onDelete(order.id)}
            >
              Delete this order
            </button>
            <button type="button" className="btn-ghost" onClick={onClear}>
              Clear
            </button>
          </div>
        </>
      )}
    </section>
  )
}

export default OrderDetails
