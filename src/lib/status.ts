import type { Bay, LensId, StatusColor } from '../types'
import { daysOfCover } from './format'

export const STATUS_HEX: Record<StatusColor, string> = {
  green: '#2fbf71',
  yellow: '#e0b423',
  orange: '#e07a2f',
  red: '#e24b4b',
}

export const STATUS_LABEL: Record<LensId, Record<StatusColor, string>> = {
  stock: {
    green: '>21 days cover',
    yellow: '11–21 days cover',
    orange: '5–10 days · Reorder',
    red: '<5 days · Stockout risk',
  },
  turnover: {
    green: 'Fast mover',
    yellow: 'Steady',
    orange: 'Slow / 90+ days',
    red: 'Dead stock / remnant',
  },
  lots: {
    green: 'Clean single lot',
    yellow: 'Split dye-lot warning',
    orange: 'Will-call committed',
    red: 'Damage / QC hold',
  },
}

export const LENS_COPY: Record<LensId, { title: string; hint: string }> = {
  stock: {
    title: 'Stock Cover',
    hint: 'Days of available cover at current 30-day velocity',
  },
  turnover: {
    title: 'Turnover & Aging',
    hint: 'How quickly each bay is moving, including remnants',
  },
  lots: {
    title: 'Lots & Holds',
    hint: 'Dye-lot integrity, will-call commits, and QC holds',
  },
}

export function bayCover(bay: Bay): number {
  return daysOfCover(bay.sqftOnHand, bay.committedSqft, bay.velocity30d)
}

export function stockColor(bay: Bay): StatusColor {
  const cover = bayCover(bay)
  if (cover < 5) return 'red'
  if (cover <= 10) return 'orange'
  if (cover <= 21) return 'yellow'
  return 'green'
}

export function turnoverColor(bay: Bay): StatusColor {
  if (bay.remnant || bay.turnover === 'dead') return 'red'
  if (bay.turnover === 'slow' || bay.agingDays >= 90) return 'orange'
  if (bay.turnover === 'steady') return 'yellow'
  return 'green'
}

export function lotsColor(bay: Bay): StatusColor {
  if (bay.qcHold) return 'red'
  if (bay.aisle === 'WC' || bay.committedSqft > 0) return 'orange'
  if (bay.splitLot) return 'yellow'
  return 'green'
}

export function colorForLens(bay: Bay, lens: LensId): StatusColor {
  if (lens === 'turnover') return turnoverColor(bay)
  if (lens === 'lots') return lotsColor(bay)
  return stockColor(bay)
}

export function matchesSearch(bay: Bay, query: string): boolean {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return (
    bay.sku.toLowerCase().includes(q) ||
    bay.productName.toLowerCase().includes(q) ||
    bay.dyeLot.toLowerCase().includes(q) ||
    bay.id.toLowerCase().includes(q) ||
    bay.shade.toLowerCase().includes(q)
  )
}
