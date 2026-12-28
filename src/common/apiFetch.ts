/** Sent on `window` when the API answers that nobody is signed in any more. */
export const SESSION_ENDED = 'session-ended'

function csrfToken() {
  const name = 'XSRF-TOKEN='
  return document.cookie
    .split('; ')
    .find((cookie) => cookie.startsWith(name))
    ?.slice(name.length)
}

/** `fetch` for the API. Changes carry a token that proves they come from this site and not another one. */
export async function apiFetch(url: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers)
  if (init.method && init.method !== 'GET') {
    // Logging out removes the token, and any read brings it back.
    if (!csrfToken()) await fetch('/api/auth/me')
    headers.set('X-XSRF-TOKEN', csrfToken() ?? '')
  }
  const res = await fetch(url, { ...init, headers })
  // A 401 from /api/auth is a wrong password, not an ended session.
  if (res.status === 401 && !url.startsWith('/api/auth/')) window.dispatchEvent(new Event(SESSION_ENDED))
  return res
}
