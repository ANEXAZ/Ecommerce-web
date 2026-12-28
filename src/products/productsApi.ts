import { sendRequest } from '../common/apiRequest.ts'
import type { Page } from '../common/types.ts'
import { useApi } from '../common/useApi.ts'
import type { Product, ProductFilters, ProductInput } from './types.ts'

const SHOP_URL = '/api/products'
const ADMIN_URL = '/api/admin/products'

function listUrl(baseUrl: string, filters: ProductFilters, page: number, size: number) {
  const params = new URLSearchParams({ page: String(page), size: String(size) })
  for (const [name, value] of Object.entries(filters)) {
    if (value) params.set(name, value)
  }
  return `${baseUrl}?${params}`
}

export function useProducts(filters: ProductFilters, page: number) {
  return useApi<Page<Product>>(listUrl(SHOP_URL, filters, page, 12))
}

export function useProduct(slug: string) {
  return useApi<Product>(`${SHOP_URL}/${encodeURIComponent(slug)}`)
}

export function useAdminProducts(filters: ProductFilters, page: number) {
  return useApi<Page<Product>>(listUrl(ADMIN_URL, filters, page, 20))
}

export function useAdminProduct(id: string) {
  return useApi<Product>(`${ADMIN_URL}/${encodeURIComponent(id)}`)
}

export function createProduct(input: ProductInput) {
  return sendRequest('POST', ADMIN_URL, input)
}

export function updateProduct(id: number, input: ProductInput) {
  return sendRequest('PUT', `${ADMIN_URL}/${id}`, input)
}

export function setProductActive(product: Product, active: boolean) {
  const { name, description, price, stock, imageUrl, category } = product
  return updateProduct(product.id, { name, description, price, stock, imageUrl, categoryId: category.id, active })
}
