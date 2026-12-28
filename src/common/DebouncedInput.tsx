import { useEffect, useState } from 'react'
import type { ComponentProps } from 'react'

const DELAY_MS = 350

interface DebouncedInputProps extends Omit<ComponentProps<'input'>, 'value' | 'onChange'> {
  value: string
  onChange: (value: string) => void
}

/** A text input that reports its value once typing pauses. */
function DebouncedInput({ value, onChange, ...inputProps }: DebouncedInputProps) {
  const [draft, setDraft] = useState(value)
  const [lastValue, setLastValue] = useState(value)
  const [reported, setReported] = useState<string | null>(null)

  // Follow changes made elsewhere, but don't overwrite newer typing with our own reported value.
  if (value !== lastValue) {
    setLastValue(value)
    setReported(null)
    if (value !== reported) setDraft(value)
  }

  useEffect(() => {
    const next = draft.trim()
    if (next === value) return undefined
    const timer = setTimeout(() => {
      setReported(next)
      onChange(next)
    }, DELAY_MS)
    return () => clearTimeout(timer)
  }, [draft, value, onChange])

  return <input {...inputProps} value={draft} onChange={(event) => setDraft(event.target.value)} />
}

export default DebouncedInput
