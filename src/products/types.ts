import type { Category } from '../categories/types.ts'

export interface Product {
  id: number
  name: string
  slug: string
  description: string
  price: number
  stock: number
  imageUrl: string | null
  active: boolean
  category: Category
}

/** What the API needs to create or update a product. */
export type ProductInput = Pick<
  Product,
  'name' | 'description' | 'price' | 'stock' | 'imageUrl' | 'active'
> & { categoryId: number }

export const sortOptions = {
  NEWEST: 'Newest',
  PRICE_ASC: 'Price: low to high',
  PRICE_DESC: 'Price: high to low',
  NAME: 'Name',
}

export type ProductSort = keyof typeof sortOptions

/** Empty strings mean "no filter". */
export interface ProductFilters {
  query: string
  category: string
  minPrice: string
  maxPrice: string
  sort: ProductSort
}
