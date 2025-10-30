export const CONVERSION_RATES: Record<string, number> = {
  USD: 1,
  CAD: 1.36,
  GBP: 0.79,
  NGN: 1550,
  ZAR: 18.5,
  AUD: 1.53,
  EUR: 0.92,
  JPY: 149.5,
  INR: 83.2,
}

export function convertPrice(priceUSD: number, currency: string): number {
  const rate = CONVERSION_RATES[currency] || 1
  return Math.round(priceUSD * rate)
}

export function formatPrice(price: number, symbol: string): string {
  return `${symbol}${price.toLocaleString()}`
}
