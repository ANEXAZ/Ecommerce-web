export interface Category {
  id: number
  name: string
  slug: string
}

export interface Product {
  id: number
  name: string
  slug: string
  description: string
  price: number
  stock: number
  imageUrl: string | null
  category: Category
}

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
