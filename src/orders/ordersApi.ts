import { apiFetch } from '../common/apiFetch.ts'
import type { Page } from '../common/types.ts'
import type { NewOrder, Order } from './types.ts'

const BASE_URL = '/api/admin/orders'

export async function fetchOrders(page: number, size: number): Promise<Page<Order>> {
  const res = await apiFetch(`${BASE_URL}?page=${page}&size=${size}`)
  if (!res.ok) throw new Error(`Could not load orders (${res.status})`)
  return res.json()
}

export async function searchOrders(term: string): Promise<Order[]> {
  const res = await apiFetch(`${BASE_URL}/search?query=${encodeURIComponent(term)}`)
  if (!res.ok) throw new Error(`Search failed (${res.status})`)
  return res.json()
}

/** Resolves to null when the order does not exist. */
export async function fetchOrder(id: string): Promise<Order | null> {
  const res = await apiFetch(`${BASE_URL}/${encodeURIComponent(id)}`)
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`Could not load order ${id}`)
  return res.json()
}

export async function createOrder(order: NewOrder): Promise<Order> {
  const res = await apiFetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order),
  })
  if (!res.ok) throw new Error(`Create failed (${res.status})`)
  return res.json()
}

export async function deleteOrder(id: number): Promise<void> {
  const res = await apiFetch(`${BASE_URL}/${id}`, { method: 'DELETE' })
  if (res.status === 404) throw new Error('Order not found')
  if (!res.ok) throw new Error(`Delete failed (${res.status})`)
}
