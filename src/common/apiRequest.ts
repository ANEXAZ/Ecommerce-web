import { apiFetch } from './apiFetch.ts'

/** An error the API explained. `fieldErrors` maps form fields to what is wrong with them. */
export class ApiError extends Error {
  fieldErrors: Record<string, string>

  constructor(message: string, fieldErrors: Record<string, string> = {}) {
    super(message)
    this.fieldErrors = fieldErrors
  }
}

interface Problem {
  detail?: string
  errors?: Record<string, string>
}

/** Sends a change to the API and resolves to its answer, if it has one. Throws an ApiError with a message that can be shown to the user. */
export async function sendRequest<T = void>(
  method: 'POST' | 'PUT' | 'DELETE',
  url: string,
  body?: unknown,
): Promise<T> {
  let res: Response
  try {
    res = await apiFetch(url, {
      method,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError('The server could not be reached. Try again.')
  }
  if (res.ok) return (res.status === 204 ? undefined : await res.json()) as T

  const problem: Problem = await res.json().catch(() => ({}))
  if (problem.errors) throw new ApiError('Some fields need fixing.', problem.errors)
  throw new ApiError(problem.detail ?? `Something went wrong (${res.status}). Try again.`)
}
