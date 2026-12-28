const money = new Intl.NumberFormat(undefined, { style: 'currency', currency: 'EGP' })
// en-GB writes dates as dd/mm/yyyy.
const dateTime = new Intl.DateTimeFormat('en-GB', { dateStyle: 'short', timeStyle: 'short' })

export function formatMoney(amount: number) {
  return money.format(amount)
}

export function formatDate(value: string) {
  return dateTime.format(new Date(value))
}
