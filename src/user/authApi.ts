import { apiFetch } from '../common/apiFetch.ts'
import { sendRequest } from '../common/apiRequest.ts'
import type { Credentials, Registration, User } from './types.ts'

const BASE_URL = '/api/auth'

/** Resolves to null for a visitor. */
export async function fetchCurrentUser(): Promise<User | null> {
  const res = await apiFetch(`${BASE_URL}/me`)
  if (res.status === 204) return null
  if (!res.ok) throw new Error(`Could not check who is logged in (${res.status})`)
  return res.json()
}

export function logIn(credentials: Credentials) {
  return sendRequest<User>('POST', `${BASE_URL}/login`, credentials)
}

export function signUp(registration: Registration) {
  return sendRequest<User>('POST', `${BASE_URL}/register`, registration)
}

export function logOut() {
  return sendRequest('POST', `${BASE_URL}/logout`)
}
