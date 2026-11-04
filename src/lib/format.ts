const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0, // menu prices are whole rupees
})

export function formatINR(amount: number): string {
  return inr.format(amount)
}
