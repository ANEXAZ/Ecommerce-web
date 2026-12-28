import { useCallback, useMemo, useState } from 'react'
import type { SubmitEvent } from 'react'
import { errorMessage } from '../common/errorMessage.ts'
import Pagination from '../common/Pagination.tsx'
import type { ShowStatus, Status } from '../common/types.ts'
import CreateOrderForm from './CreateOrderForm.tsx'
import OrderDetails from './OrderDetails.tsx'
import { deleteOrder } from './ordersApi.ts'
import OrdersHeader from './OrdersHeader.tsx'
import OrderTable from './OrderTable.tsx'
import type { Order } from './types.ts'
import { useOrderDetails } from './useOrderDetails.ts'
import { useOrderList } from './useOrderList.ts'
import { useOrderSearch } from './useOrderSearch.ts'

function newestFirst(orders: Order[]) {
  return [...orders].sort((a, b) => Date.parse(b.createdDate) - Date.parse(a.createdDate))
}

function OrdersPage() {
  const [status, setStatus] = useState<Status | null>(null)
  const [lookupId, setLookupId] = useState('')
  const [deletingId, setDeletingId] = useState<number | null>(null)

  const showStatus = useCallback<ShowStatus>((type, message) => setStatus({ type, message }), [])

  const { page, loading, load } = useOrderList(showStatus)
  const { query, setQuery, term, results, searching, refresh: refreshSearch } = useOrderSearch(showStatus)
  const details = useOrderDetails(showStatus)

  const searchActive = term !== ''
  const source = searchActive ? results : page.content
  const orders = useMemo(() => newestFirst(source), [source])
  const shownCount = searchActive ? orders.length : page.totalElements

  async function refresh(number = page.number, size = page.size) {
    await load(number, size)
    await refreshSearch()
  }

  async function handleRefreshClick() {
    if (await load(page.number, page.size)) showStatus('ok', 'Orders updated')
    await refreshSearch()
  }

  function selectOrder(id: string, known?: Order) {
    setLookupId(id)
    void details.select(id, known)
  }

  async function handleCreated(created: Order) {
    showStatus('ok', 'Order created')
    // New orders land on the last page, so jump there to show the result.
    await refresh(Math.floor(page.totalElements / page.size))
    selectOrder(String(created.id), created)
  }

  async function handleDelete(id: number) {
    if (!window.confirm(`Delete order #${id}?`)) return

    setDeletingId(id)
    try {
      await deleteOrder(id)
      showStatus('ok', `Deleted order #${id}`)
      if (details.selectedId === String(id)) details.clear()
      await refresh()
    } catch (error) {
      showStatus('error', errorMessage(error, 'Could not delete order'))
    } finally {
      setDeletingId(null)
    }
  }

  function handleLookup(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const id = lookupId.trim()
    if (!id) {
      showStatus('error', 'Enter an order id')
      return
    }
    selectOrder(id, page.content.find((order) => String(order.id) === id))
  }

  let listCaption = 'Select a row for details, or look up an id.'
  if (searching) listCaption = 'Searching…'
  else if (searchActive) {
    listCaption = `${shownCount} ${shownCount === 1 ? 'match' : 'matches'} for “${term}”`
  }

  let emptyMessage = 'No orders yet. Create one to get started.'
  if (loading) emptyMessage = 'Loading orders…'
  else if (searching) emptyMessage = 'Searching…'
  else if (searchActive) emptyMessage = `No orders match “${term}”.`

  return (
    <div className="app-shell">
      <title>Orders</title>
      <OrdersHeader orderCount={shownCount} />

      {status && (
        <p className={`banner banner-${status.type}`} role="status">
          {status.message}
        </p>
      )}

      <div className="layout">
        <CreateOrderForm onCreated={handleCreated} showStatus={showStatus} />

        <section className="panel panel-wide" aria-labelledby="list-heading">
          <div className="panel-toolbar">
            <div>
              <h2 id="list-heading">All orders</h2>
              <p className="muted">{listCaption}</p>
            </div>
            <button type="button" className="btn-ghost" onClick={handleRefreshClick} disabled={loading}>
              {loading ? 'Refreshing…' : 'Refresh'}
            </button>
          </div>

          <div className="search-row">
            <label>
              Search orders
              <input
                type="search"
                name="search"
                placeholder="Customer or product name…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
            <button type="button" className="btn-ghost" onClick={() => setQuery('')} disabled={!query}>
              Clear
            </button>
          </div>

          <form className="lookup" onSubmit={handleLookup}>
            <label>
              Order id
              <input
                name="lookupId"
                placeholder="e.g. 12"
                value={lookupId}
                onChange={(event) => setLookupId(event.target.value)}
              />
            </label>
            <button type="submit" className="btn-secondary">
              Show details
            </button>
          </form>

          {orders.length === 0 ? (
            <p className="empty">{emptyMessage}</p>
          ) : (
            <OrderTable
              orders={orders}
              selectedId={details.selectedId}
              deletingId={deletingId}
              busy={loading || searching}
              onSelect={(order) => selectOrder(String(order.id), order)}
              onDelete={handleDelete}
            />
          )}

          {!searchActive && (
            <Pagination
              itemName="orders"
              page={page.number}
              size={page.size}
              totalPages={page.totalPages}
              totalElements={page.totalElements}
              disabled={loading || searching}
              onPage={(number) => refresh(number)}
              onSizeChange={(size) => refresh(0, size)}
            />
          )}
        </section>
      </div>

      <OrderDetails
        order={details.order}
        loading={details.loading}
        deleting={details.order !== null && deletingId === details.order.id}
        onDelete={handleDelete}
        onClear={details.clear}
      />
    </div>
  )
}

export default OrdersPage
