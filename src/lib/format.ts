export function formatNumber(value: number, digits = 0): string {
  return value.toLocaleString('en-US', {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  })
}

export function formatSqft(value: number): string {
  return `${formatNumber(Math.round(value))} sq ft`
}

export function formatMoney(value: number): string {
  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  })
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

export function daysOfCover(onHand: number, committed: number, velocity30d: number): number {
  const available = Math.max(0, onHand - committed)
  const daily = velocity30d / 30
  if (daily <= 0.05) return available > 0 ? 99 : 0
  return available / daily
}

export function availableSqft(onHand: number, committed: number): number {
  return Math.max(0, onHand - committed)
}
