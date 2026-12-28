const money = new Intl.NumberFormat(undefined, { style: 'currency', currency: 'EGP' })

export function formatMoney(amount: number) {
  return money.format(amount)
}

export function formatDate(value: string) {
  return new Date(value).toLocaleString()
}
