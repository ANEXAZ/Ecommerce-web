import { useEffect, useState } from 'react'
import { apiFetch } from './apiFetch.ts'

/** The latest answer for each address, so that returning to a page shows it at once while it reloads. */
const cache = new Map<string, unknown>()

interface Loaded<T> {
  request: string
  data?: T
  /** The HTTP status, or 0 when the server could not be reached. */
  errorStatus?: number
}

/** Loads JSON from `url`, and again whenever it changes. The previous data stays available meanwhile. */
export function useApi<T>(url: string) {
  const [attempt, setAttempt] = useState(0)
  const [loaded, setLoaded] = useState<Loaded<T>>({ request: '' })
  const request = `${attempt} ${url}`

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      let errorStatus = 0
      try {
        const res = await apiFetch(url, { signal: controller.signal })
        if (res.ok) {
          const data: T = await res.json()
          cache.set(url, data)
          if (!controller.signal.aborted) setLoaded({ request, data })
          return
        }
        errorStatus = res.status
      } catch {
        // Reported below as status 0.
      }
      if (!controller.signal.aborted) setLoaded({ request, errorStatus })
    }

    void load()
    return () => controller.abort()
  }, [url, request])

  const loading = loaded.request !== request
  return {
    data: loading ? ((cache.get(url) as T | undefined) ?? loaded.data) : loaded.data,
    loading,
    errorStatus: loading ? undefined : loaded.errorStatus,
    retry: () => setAttempt((current) => current + 1),
  }
}
