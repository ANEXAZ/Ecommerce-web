import { useCallback, useEffect, useState } from 'react'
import { errorMessage } from '../common/errorMessage.ts'
import type { Page, ShowStatus } from '../common/types.ts'
import { fetchOrders } from './ordersApi.ts'
import type { Order } from './types.ts'

const emptyPage: Page<Order> = {
  content: [],
  number: 0,
  size: 10,
  totalElements: 0,
  totalPages: 0,
}

export function useOrderList(showStatus: ShowStatus) {
  const [page, setPage] = useState(emptyPage)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    fetchOrders(emptyPage.number, emptyPage.size)
      .then((firstPage) => {
        if (!cancelled) setPage(firstPage)
      })
      .catch((error: unknown) => {
        if (!cancelled) showStatus('error', errorMessage(error, 'Could not load orders'))
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [showStatus])

  /** Resolves to whether the page was loaded. */
  const load = useCallback(
    async (number: number, size: number) => {
      setLoading(true)
      try {
        let loaded = await fetchOrders(number, size)
        // The page we asked for may no longer exist (e.g. after a delete), so fall back to the last page.
        if (number > 0 && number >= loaded.totalPages) {
          loaded = await fetchOrders(Math.max(0, loaded.totalPages - 1), size)
        }
        setPage(loaded)
        return true
      } catch (error) {
        showStatus('error', errorMessage(error, 'Could not load orders'))
        return false
      } finally {
        setLoading(false)
      }
    },
    [showStatus],
  )

  return { page, loading, load }
}
