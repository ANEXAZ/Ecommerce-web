export interface Order {
  id: number
  customerName: string
  productName: string
  quantity: number
  price: number
  createdDate: string
}

export type NewOrder = Pick<Order, 'customerName' | 'productName' | 'quantity' | 'price'>
