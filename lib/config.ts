/** Illustrative exchange rate. INR is the base pricing currency; change this one value to update every USD price. */
export const INR_PER_USD = 85

export type CurrencyMode = 'both' | 'inr' | 'usd'

export function toUsd(inr: number) {
  return Math.round((inr / INR_PER_USD) * 100) / 100
}

export function formatInr(inr: number) {
  return `₹${Math.round(inr).toLocaleString('en-IN')}`
}

export function formatUsd(inr: number) {
  return `$${toUsd(inr).toFixed(2)}`
}
