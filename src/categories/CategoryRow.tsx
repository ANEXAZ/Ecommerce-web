import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { errorMessage } from '../common/errorMessage.ts'
import type { ShowStatus } from '../common/types.ts'
import { deleteCategory, renameCategory } from './categoriesApi.ts'
import type { Category } from './types.ts'

interface CategoryRowProps {
  category: Category
  onChanged: () => void
  showStatus: ShowStatus
}

function CategoryRow({ category, onChanged, showStatus }: CategoryRowProps) {
  const [draft, setDraft] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function run(change: () => Promise<void>, doneMessage: string) {
    setBusy(true)
    try {
      await change()
      setDraft(null)
      showStatus('ok', doneMessage)
      onChanged()
    } catch (error) {
      showStatus('error', errorMessage(error, 'The category could not be changed'))
    } finally {
      setBusy(false)
    }
  }

  function handleRename(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = draft?.trim()
    if (name) void run(() => renameCategory(category.id, name), `Renamed ${category.name} to ${name}`)
  }

  function handleDelete() {
    if (!window.confirm(`Delete the category ${category.name}?`)) return
    void run(() => deleteCategory(category.id), `Deleted ${category.name}`)
  }

  if (draft !== null) {
    return (
      <li>
        <form className="category-form" onSubmit={handleRename}>
          <input
            aria-label={`New name for ${category.name}`}
            autoFocus
            required
            maxLength={60}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <button type="submit" className="btn-primary" disabled={busy}>
            Save
          </button>
          <button type="button" className="btn-ghost" disabled={busy} onClick={() => setDraft(null)}>
            Cancel
          </button>
        </form>
      </li>
    )
  }

  return (
    <li>
      <span className="category-name">{category.name}</span>
      <button
        type="button"
        className="btn-ghost"
        aria-label={`Rename ${category.name}`}
        disabled={busy}
        onClick={() => setDraft(category.name)}
      >
        Rename
      </button>
      <button
        type="button"
        className="btn-danger"
        aria-label={`Delete ${category.name}`}
        disabled={busy}
        onClick={handleDelete}
      >
        Delete
      </button>
    </li>
  )
}

export default CategoryRow
