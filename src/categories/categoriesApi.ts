import { sendRequest } from '../common/apiRequest.ts'
import { useApi } from '../common/useApi.ts'
import type { Category } from './types.ts'

const ADMIN_URL = '/api/admin/categories'

export function useCategories() {
  return useApi<Category[]>('/api/categories')
}

export function createCategory(name: string) {
  return sendRequest('POST', ADMIN_URL, { name })
}

export function renameCategory(id: number, name: string) {
  return sendRequest('PUT', `${ADMIN_URL}/${id}`, { name })
}

export function deleteCategory(id: number) {
  return sendRequest('DELETE', `${ADMIN_URL}/${id}`)
}
