import { useCallback, useEffect, useRef } from 'react'
import type { Category } from '../categories/types.ts'
import DebouncedInput from '../common/DebouncedInput.tsx'
import { sortOptions } from './types.ts'
import type { ProductFilters, ProductSort } from './types.ts'

interface ProductFilterBarProps {
  categories: Category[]
  filters: ProductFilters
  onChange: (changes: Partial<ProductFilters>) => void
}

function ProductFilterBar({ categories, filters, onChange }: ProductFilterBarProps) {
  const setQuery = useCallback((query: string) => onChange({ query }), [onChange])
  const setMinPrice = useCallback((minPrice: string) => onChange({ minPrice }), [onChange])
  const setMaxPrice = useCallback((maxPrice: string) => onChange({ maxPrice }), [onChange])
  const categoryList = useRef<HTMLDivElement>(null)

  // On phones the categories are one scrolling row, so bring the selected one into view.
  useEffect(() => {
    const list = categoryList.current
    const selected = list?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (!list || !selected) return
    const { left, width } = selected.getBoundingClientRect()
    list.scrollLeft += left - list.getBoundingClientRect().left - (list.clientWidth - width) / 2
  }, [categories, filters.category])

  return (
    <search className="filters">
      <div ref={categoryList} className="category-list" role="group" aria-label="Category">
        {[{ slug: '', name: 'All' }, ...categories].map((category) => (
          <button
            key={category.slug}
            type="button"
            className="chip"
            aria-pressed={filters.category === category.slug}
            onClick={() => onChange({ category: category.slug })}
          >
            {category.name}
          </button>
        ))}
      </div>
      <div className="filter-fields">
        <label className="filter-search">
          Search
          <DebouncedInput
            type="search"
            placeholder="Product name"
            value={filters.query}
            onChange={setQuery}
          />
        </label>
        <label>
          Min price (EGP)
          <DebouncedInput
            type="number"
            min="0"
            placeholder="0"
            value={filters.minPrice}
            onChange={setMinPrice}
          />
        </label>
        <label>
          Max price (EGP)
          <DebouncedInput
            type="number"
            min="0"
            placeholder="Any"
            value={filters.maxPrice}
            onChange={setMaxPrice}
          />
        </label>
        <label>
          Sort by
          <select
            value={filters.sort}
            onChange={(event) => onChange({ sort: event.target.value as ProductSort })}
          >
            {Object.entries(sortOptions).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </search>
  )
}

export default ProductFilterBar
