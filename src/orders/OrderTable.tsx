import { formatDate, formatMoney } from '../common/format.ts'
import type { Order } from './types.ts'

interface OrderTableProps {
  orders: Order[]
  selectedId: string | null
  deletingId: number | null
  busy: boolean
  onSelect: (order: Order) => void
  onDelete: (id: number) => void
}

function OrderTable({ orders, selectedId, deletingId, busy, onSelect, onDelete }: OrderTableProps) {
  return (
    <div className={`table-wrap${busy ? ' is-busy' : ''}`}>
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Created</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr
              key={order.id}
              className={String(order.id) === selectedId ? 'row-active' : undefined}
              onClick={() => onSelect(order)}
            >
              <td>{order.id}</td>
              <td className="name-cell">{order.customerName}</td>
              <td className="name-cell">{order.productName}</td>
              <td>{order.quantity}</td>
              <td>{formatMoney(order.price)}</td>
              <td>{formatDate(order.createdDate)}</td>
              <td>
                <button
                  type="button"
                  className="btn-danger"
                  disabled={deletingId === order.id}
                  onClick={(event) => {
                    event.stopPropagation()
                    onDelete(order.id)
                  }}
                >
                  {deletingId === order.id ? 'Deleting…' : 'Delete'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default OrderTable
