import { useCallback, useEffect, useRef, useState } from 'react'
import { errorMessage } from '../common/errorMessage.ts'
import type { ShowStatus } from '../common/types.ts'
import { searchOrders } from './ordersApi.ts'
import type { Order } from './types.ts'

const DEBOUNCE_MS = 350

interface SearchState {
  term: string
  results: Order[]
  loading: boolean
}

export function useOrderSearch(showStatus: ShowStatus) {
  const [query, setQuery] = useState('')
  const [search, setSearch] = useState<SearchState>({ term: '', results: [], loading: false })
  const latestRequest = useRef(0)
  const term = query.trim()

  const run = useCallback(
    async (searchTerm: string) => {
      const request = ++latestRequest.current
      setSearch((current) => ({
        term: searchTerm,
        results: current.term === searchTerm ? current.results : [],
        loading: true,
      }))
      let results: Order[] = []
      try {
        results = await searchOrders(searchTerm)
      } catch (error) {
        if (request === latestRequest.current) {
          showStatus('error', errorMessage(error, 'Could not search orders'))
        }
      }
      // Ignore a slow response once a newer search has started.
      if (request === latestRequest.current) {
        setSearch({ term: searchTerm, results, loading: false })
      }
    },
    [showStatus],
  )

  useEffect(() => {
    if (!term) return undefined
    const timer = setTimeout(() => run(term), DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [term, run])

  const refresh = async () => {
    if (term) await run(term)
  }

  return {
    query,
    setQuery,
    term,
    // While a new term is loading, these are still the previous matches.
    results: search.results,
    searching: term !== '' && (search.term !== term || search.loading),
    refresh,
  }
}
