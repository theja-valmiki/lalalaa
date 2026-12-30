export const formatDate = (date: Date, locale = 'en-IN') =>
  new Intl.DateTimeFormat(locale, {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
export const formatCurrency = (amount: number, locale = 'en-IN') =>
  new Intl.NumberFormat(locale, { style: 'currency', currency: 'INR' }).format(
    amount,
  )
export const nonBlank = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0
