export interface User {
  id: number
  name: string
  email: string
  role: 'CUSTOMER' | 'ADMIN'
}

export interface Credentials {
  email: string
  password: string
}

export interface Registration extends Credentials {
  name: string
}
