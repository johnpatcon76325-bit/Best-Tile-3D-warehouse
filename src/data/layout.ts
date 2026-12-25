import type { AisleId } from '../types'

export const WAREHOUSE_LABELS = {
  raleigh: 'Raleigh',
  durham: 'Durham',
  charlotte: 'Charlotte',
  greensboro: 'Greensboro',
} as const

export const AISLES: { id: Exclude<AisleId, 'WC' | 'RM'>; name: string; x: number }[] = [
  { id: 'A', name: 'Large-Format Porcelain', x: -12 },
  { id: 'B', name: 'Ceramic & Subway', x: -4 },
  { id: 'C', name: 'Natural Stone & Mosaics', x: 4 },
  { id: 'D', name: 'Setting Materials', x: 12 },
]

export const BAYS_PER_SIDE = 6
export const LEVELS = 3
export const BAY_PITCH_Z = 2.2
export const RACK_OFFSET = 1.42
export const BAY_START_Z = -6.4
export const LEVEL_HEIGHT = 1.42
export const RACK_HEIGHT = 4.55

export function bayZ(index: number): number {
  return BAY_START_Z + index * BAY_PITCH_Z
}

export function prefixFor(warehouse: string): string {
  if (warehouse === 'durham') return 'DUR'
  if (warehouse === 'charlotte') return 'CLT'
  if (warehouse === 'greensboro') return 'GSO'
  return 'RAL'
}
