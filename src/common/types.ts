export interface Page<T> {
  content: T[]
  number: number
  size: number
  totalElements: number
  totalPages: number
}

export interface Status {
  type: 'ok' | 'error'
  message: string
}

export type ShowStatus = (type: Status['type'], message: string) => void
