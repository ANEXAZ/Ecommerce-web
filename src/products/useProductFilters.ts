import { useCallback } from 'react'
import { useSearchParams } from 'react-router'
import { sortOptions } from './types.ts'
import type { ProductFilters, ProductSort } from './types.ts'

const DEFAULT_SORT: ProductSort = 'NEWEST'

function readPrice(value: string | null) {
  return value && Number(value) >= 0 ? value : ''
}

function readSort(value: string | null): ProductSort {
  return value && Object.hasOwn(sortOptions, value) ? (value as ProductSort) : DEFAULT_SORT
}

/** Keeps the filters in the page address, so they survive a refresh and can be shared. */
export function useProductFilters() {
  const [params, setParams] = useSearchParams()

  const filters: ProductFilters = {
    query: params.get('query') ?? '',
    category: params.get('category') ?? '',
    minPrice: readPrice(params.get('minPrice')),
    maxPrice: readPrice(params.get('maxPrice')),
    sort: readSort(params.get('sort')),
  }
  // The address counts pages from 1, the API from 0.
  const pageParam = Number(params.get('page'))
  const page = Number.isInteger(pageParam) && pageParam > 1 ? pageParam - 1 : 0

  const setFilters = useCallback(
    (changes: Partial<ProductFilters>) => {
      setParams(
        (current) => {
          const next = new URLSearchParams(current)
          next.delete('page')
          for (const [name, value] of Object.entries(changes)) {
            if (value && value !== DEFAULT_SORT) next.set(name, value)
            else next.delete(name)
          }
          return next
        },
        { replace: true, preventScrollReset: true },
      )
    },
    [setParams],
  )

  function setPage(number: number) {
    setParams((current) => {
      const next = new URLSearchParams(current)
      if (number > 0) next.set('page', String(number + 1))
      else next.delete('page')
      return next
    })
  }

  return { filters, page, setFilters, setPage }
}
