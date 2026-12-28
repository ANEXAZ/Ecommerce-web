import type { Page } from '../common/types.ts'
import { useApi } from '../common/useApi.ts'
import type { Category, Product, ProductFilters } from './types.ts'

const PAGE_SIZE = 12

export function useProducts(filters: ProductFilters, page: number) {
  const params = new URLSearchParams({ page: String(page), size: String(PAGE_SIZE) })
  for (const [name, value] of Object.entries(filters)) {
    if (value) params.set(name, value)
  }
  return useApi<Page<Product>>(`/api/products?${params}`)
}

export function useProduct(slug: string) {
  return useApi<Product>(`/api/products/${encodeURIComponent(slug)}`)
}

export function useCategories() {
  return useApi<Category[]>('/api/categories')
}
