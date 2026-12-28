import { useState } from 'react'
import { logOut } from './authApi.ts'

function LogOutButton() {
  const [state, setState] = useState<'ready' | 'working' | 'failed'>('ready')

  async function handleClick() {
    setState('working')
    try {
      await logOut()
      // A full page load also forgets everything that was loaded for this account.
      window.location.assign('/products')
    } catch {
      setState('failed')
    }
  }

  return (
    <button type="button" className="link-button" disabled={state === 'working'} onClick={handleClick}>
      {state === 'failed' ? 'Log out failed, try again' : 'Log out'}
    </button>
  )
}

export default LogOutButton
