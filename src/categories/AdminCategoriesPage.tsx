import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { errorMessage } from '../common/errorMessage.ts'
import LoadError from '../common/LoadError.tsx'
import PageHeading from '../common/PageHeading.tsx'
import StatusBanner from '../common/StatusBanner.tsx'
import type { ShowStatus, Status } from '../common/types.ts'
import './categories.css'
import { createCategory, useCategories } from './categoriesApi.ts'
import CategoryRow from './CategoryRow.tsx'

function AdminCategoriesPage() {
  const { data: categories, errorStatus, retry: reload } = useCategories()
  const [status, setStatus] = useState<Status | null>(null)
  const [name, setName] = useState('')
  const [saving, setSaving] = useState(false)

  const showStatus: ShowStatus = (type, message) => setStatus({ type, message })

  async function handleCreate(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const newName = name.trim()
    if (!newName) return

    setSaving(true)
    try {
      await createCategory(newName)
      setName('')
      showStatus('ok', `Added ${newName}`)
      reload()
    } catch (error) {
      showStatus('error', errorMessage(error, 'The category could not be added'))
    } finally {
      setSaving(false)
    }
  }

  function renderList() {
    if (errorStatus !== undefined) {
      return <LoadError message="Categories could not be loaded." onRetry={reload} />
    }
    if (!categories) return <p className="empty delayed">Loading categories…</p>
    if (categories.length === 0) return <p className="empty">No categories yet. Add the first one above.</p>
    return (
      <ul className="category-rows">
        {categories.map((category) => (
          <CategoryRow key={category.id} category={category} onChanged={reload} showStatus={showStatus} />
        ))}
      </ul>
    )
  }

  return (
    <div className="app-shell">
      <title>Categories</title>
      <PageHeading title="Categories" note="How shoppers browse your products" />
      <StatusBanner status={status} />
      <section className="panel">
        <form className="category-form" onSubmit={handleCreate}>
          <input
            aria-label="New category name"
            placeholder="New category name"
            required
            maxLength={60}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <button type="submit" className="btn-primary" disabled={saving}>
            Add category
          </button>
        </form>
        {renderList()}
      </section>
    </div>
  )
}

export default AdminCategoriesPage
