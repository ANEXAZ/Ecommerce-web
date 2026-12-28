const money = new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' })

export function formatMoney(amount: number) {
  return money.format(amount)
}

export function formatDate(value: string) {
  return new Date(value).toLocaleString()
}
