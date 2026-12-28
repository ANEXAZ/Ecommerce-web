import { useState } from 'react'
import { errorMessage } from '../common/errorMessage.ts'
import type { ShowStatus } from '../common/types.ts'
import { fetchOrder } from './ordersApi.ts'
import type { Order } from './types.ts'

export function useOrderDetails(showStatus: ShowStatus) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(false)

  /** Shows `known` (the copy we already have, if any) while the latest version loads. */
  async function select(id: string, known?: Order) {
    setSelectedId(id)
    if (known) setOrder(known)
    setLoading(true)
    try {
      const latest = await fetchOrder(id)
      setOrder(latest ?? known ?? null)
      if (!latest && !known) showStatus('error', 'Order not found')
    } catch (error) {
      if (!known) {
        showStatus('error', errorMessage(error, 'Could not load order details'))
        setOrder(null)
      }
    } finally {
      setLoading(false)
    }
  }

  function clear() {
    setSelectedId(null)
    setOrder(null)
  }

  return { selectedId, order, loading, select, clear }
}
