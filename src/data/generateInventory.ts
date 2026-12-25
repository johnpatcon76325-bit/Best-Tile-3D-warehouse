import { BAYS_PER_SIDE, LEVELS, prefixFor } from './layout'
import { PRODUCTS, productsForAisle } from './catalog'
import { daysOfCover } from '../lib/format'
import type { Bay, InboundPo, RegionId, RegionalStock, TurnoverClass, WarehouseId } from '../types'

function mulberry32(seed: number) {
  return function rand() {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const WAREHOUSE_SEED: Record<WarehouseId, number> = {
  raleigh: 20261225,
  durham: 20261104,
  charlotte: 20261018,
}

const SHADES = ['V1', 'V2', 'V3']
const CALIBERS = ['C1', 'C2', 'C3']
const ORIGINS = ['Valencia, ES', 'Sassuolo, IT', 'Monterrey, MX', 'Morbi, IN', 'Clarksville, TN']

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

function pick<T>(rand: () => number, list: T[]): T {
  return list[Math.floor(rand() * list.length)]!
}

function turnoverFrom(rand: () => number, agingDays: number, remnant: boolean): TurnoverClass {
  if (remnant) return 'dead'
  if (agingDays >= 120) return 'dead'
  if (agingDays >= 90) return 'slow'
  const roll = rand()
  if (roll < 0.34) return 'fast'
  if (roll < 0.74) return 'steady'
  return 'slow'
}

function etaFrom(rand: () => number): string {
  const day = 3 + Math.floor(rand() * 24)
  return `2027-01-${pad(day)}`
}

function makeBay(
  warehouse: WarehouseId,
  aisle: Bay['aisle'],
  bayIndex: number,
  level: number,
  side: Bay['side'],
  rand: () => number,
  force?: Partial<Bay>,
): Bay {
  const catalog = aisle === 'WC' || aisle === 'RM' ? PRODUCTS : productsForAisle(aisle)
  const product = pick(rand, catalog)
  const remnant = aisle === 'RM' || rand() < 0.06
  const splitLot = !remnant && rand() < 0.14
  const qcHold = rand() < 0.05
  const agingDays = remnant ? 70 + Math.floor(rand() * 80) : 8 + Math.floor(rand() * 110)
  const turnover = turnoverFrom(rand, agingDays, remnant)
  const pallets = remnant ? 1 : 1 + Math.floor(rand() * 2)
  const cartons = remnant
    ? 2 + Math.floor(rand() * 8)
    : Math.max(4, Math.round(product.cartonsPerPallet * pallets * (0.35 + rand() * 0.65)))
  const sqftOnHand = remnant
    ? 40 + Math.floor(rand() * 100)
    : Math.round(cartons * product.sqftPerCarton)
  const committedSqft =
    aisle === 'WC' ? Math.round(sqftOnHand * (0.55 + rand() * 0.4)) : rand() < 0.18 ? Math.round(sqftOnHand * rand() * 0.35) : 0
  const velocityBase = turnover === 'fast' ? 420 : turnover === 'steady' ? 180 : turnover === 'slow' ? 55 : 12
  const velocity30d = Math.max(4, Math.round(velocityBase * (0.6 + rand() * 0.9)))
  const bayNo = side === 'R' ? bayIndex + BAYS_PER_SIDE : bayIndex
  const prefix = prefixFor(warehouse)
  const id =
    aisle === 'WC'
      ? `${prefix}-WC${pad(bayIndex)}`
      : aisle === 'RM'
        ? `${prefix}-RM${pad(bayIndex)}-L${level}`
        : `${prefix}-${aisle}${pad(bayNo)}-L${level}`

  return {
    id,
    warehouse,
    aisle,
    bayIndex,
    level,
    side,
    sku: product.sku,
    productName: product.name,
    format: product.format,
    category: product.category,
    color: product.color,
    uom: product.uom,
    sqftOnHand,
    cartons,
    sqftPerCarton: product.sqftPerCarton,
    pallets,
    committedSqft,
    dyeLot: `DL-${2400 + Math.floor(rand() * 180)}`,
    shade: pick(rand, SHADES),
    caliber: pick(rand, CALIBERS),
    velocity30d,
    agingDays,
    turnover,
    nextPo: `PO-${prefix}-${4100 + Math.floor(rand() * 80)}`,
    eta: etaFrom(rand),
    qcHold,
    remnant,
    splitLot,
    unitCost: product.unitCost,
    clearanceTagged: false,
    ...force,
  }
}

function paintCoverBands(bays: Bay[], rand: () => number) {
  const rackBays = bays.filter((bay) => bay.aisle !== 'WC' && bay.aisle !== 'RM')
  rackBays.forEach((bay, index) => {
    const band = index % 11
    if (band === 0) {
      bay.sqftOnHand = Math.round(bay.velocity30d * 0.08)
      bay.cartons = Math.max(1, Math.round(bay.sqftOnHand / bay.sqftPerCarton))
      bay.committedSqft = 0
    } else if (band === 1) {
      bay.sqftOnHand = Math.round(bay.velocity30d * 0.28)
      bay.cartons = Math.max(2, Math.round(bay.sqftOnHand / bay.sqftPerCarton))
      bay.committedSqft = 0
    } else if (band === 2) {
      bay.sqftOnHand = Math.round(bay.velocity30d * 0.55)
      bay.cartons = Math.max(3, Math.round(bay.sqftOnHand / bay.sqftPerCarton))
      bay.committedSqft = 0
    } else if (band === 3) {
      bay.turnover = 'fast'
      bay.agingDays = 12 + Math.floor(rand() * 18)
    } else if (band === 4) {
      bay.splitLot = true
    } else if (band === 5) {
      bay.qcHold = true
    } else if (band === 6) {
      bay.agingDays = 96 + Math.floor(rand() * 30)
      bay.turnover = 'slow'
    }
  })
}

export function generateWarehouse(warehouse: WarehouseId): Bay[] {
  const rand = mulberry32(WAREHOUSE_SEED[warehouse])
  const bays: Bay[] = []

  for (const aisle of ['A', 'B', 'C', 'D'] as const) {
    for (const side of ['L', 'R'] as const) {
      for (let bayIndex = 1; bayIndex <= BAYS_PER_SIDE; bayIndex += 1) {
        for (let level = 1; level <= LEVELS; level += 1) {
          bays.push(makeBay(warehouse, aisle, bayIndex, level, side, rand))
        }
      }
    }
  }

  for (let i = 1; i <= 8; i += 1) {
    bays.push(
      makeBay(warehouse, 'WC', i, 1, 'F', rand, {
        remnant: false,
        qcHold: false,
        splitLot: rand() < 0.2,
        committedSqft: 0,
      }),
    )
    const last = bays[bays.length - 1]!
    last.committedSqft = Math.round(last.sqftOnHand * 0.82)
  }

  for (let i = 1; i <= 8; i += 1) {
    for (let level = 1; level <= 2; level += 1) {
      bays.push(
        makeBay(warehouse, 'RM', i, level, 'F', rand, {
          remnant: true,
          turnover: 'dead',
          agingDays: 95 + Math.floor(rand() * 70),
          splitLot: rand() < 0.35,
        }),
      )
    }
  }

  paintCoverBands(bays, rand)
  return bays
}

export function generateAllWarehouses(): Bay[] {
  const bays = (['raleigh', 'durham', 'charlotte'] as const).flatMap((warehouse) => generateWarehouse(warehouse))
  return syncSisterLots(bays)
}

function raleighLotForSku(bays: Bay[], sku: string): Bay | undefined {
  return bays
    .filter((bay) => bay.warehouse === 'raleigh' && bay.sku === sku && bay.aisle !== 'WC')
    .sort(
      (a, b) =>
        daysOfCover(a.sqftOnHand, a.committedSqft, a.velocity30d) -
        daysOfCover(b.sqftOnHand, b.committedSqft, b.velocity30d),
    )[0]
}

function syncSisterLots(bays: Bay[]): Bay[] {
  return bays.map((bay, index) => {
    if (bay.warehouse === 'raleigh') return bay
    const source = raleighLotForSku(bays, bay.sku)
    if (!source || index % 3 !== 0) return bay
    return { ...bay, dyeLot: source.dyeLot, shade: source.shade, caliber: source.caliber }
  })
}

export function generateGreensboroStock(raleighBays: Bay[] = []): RegionalStock[] {
  const rand = mulberry32(20260909)
  return PRODUCTS.map((product, index) => {
    const source = raleighLotForSku(raleighBays, product.sku)
    const exact = Boolean(source) && index % 2 === 0
    return {
      warehouse: 'greensboro' as const,
      sku: product.sku,
      productName: product.name,
      format: product.format,
      dyeLot: exact && source ? source.dyeLot : `DL-${2500 + Math.floor(rand() * 80)}`,
      shade: exact && source ? source.shade : pick(rand, SHADES),
      caliber: exact && source ? source.caliber : pick(rand, CALIBERS),
      sqftAvailable: 180 + Math.floor(rand() * 1400),
      bayId: `GSO-${product.aisle}${pad((index % 6) + 1)}-L${(index % 3) + 1}`,
    }
  })
}

export function regionalStockFromBays(bays: Bay[], warehouse: RegionId): RegionalStock[] {
  return bays
    .filter((bay) => bay.warehouse === warehouse && bay.aisle !== 'WC')
    .map((bay) => ({
      warehouse,
      sku: bay.sku,
      productName: bay.productName,
      format: bay.format,
      dyeLot: bay.dyeLot,
      shade: bay.shade,
      caliber: bay.caliber,
      sqftAvailable: Math.max(0, bay.sqftOnHand - bay.committedSqft),
      bayId: bay.id,
    }))
}

export function inboundFromBays(bays: Bay[]): InboundPo[] {
  const seen = new Set<string>()
  const rows: InboundPo[] = []
  for (const bay of bays) {
    if (seen.has(bay.nextPo)) continue
    seen.add(bay.nextPo)
    rows.push({
      po: bay.nextPo,
      sku: bay.sku,
      productName: bay.productName,
      eta: bay.eta,
      cartons: 18 + (bay.cartons % 24),
      origin: ORIGINS[rows.length % ORIGINS.length]!,
    })
    if (rows.length >= 8) break
  }
  return rows.sort((a, b) => a.eta.localeCompare(b.eta))
}
