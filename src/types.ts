export type WarehouseId = 'raleigh' | 'durham' | 'charlotte'
export type RegionId = WarehouseId | 'greensboro'
export type AisleId = 'A' | 'B' | 'C' | 'D' | 'WC' | 'RM'
export type LensId = 'stock' | 'turnover' | 'lots'
export type StatusColor = 'green' | 'yellow' | 'orange' | 'red'
export type TabId = 'warehouse' | 'transfers' | 'dyelot' | 'pulse'
export type CameraPreset = 'iso' | 'top' | 'aisle' | 'dock' | 'reset'
export type TurnoverClass = 'fast' | 'steady' | 'slow' | 'dead'
export type Uom = 'sqft' | 'bags' | 'sheets'

export interface Product {
  sku: string
  name: string
  format: string
  aisle: AisleId
  category: string
  color: string
  sqftPerCarton: number
  cartonsPerPallet: number
  unitCost: number
  uom: Uom
}

export interface Bay {
  id: string
  warehouse: WarehouseId
  aisle: AisleId
  bayIndex: number
  level: number
  side: 'L' | 'R' | 'F'
  sku: string
  productName: string
  format: string
  category: string
  color: string
  uom: Uom
  sqftOnHand: number
  cartons: number
  sqftPerCarton: number
  pallets: number
  committedSqft: number
  dyeLot: string
  shade: string
  caliber: string
  velocity30d: number
  agingDays: number
  turnover: TurnoverClass
  nextPo: string
  eta: string
  qcHold: boolean
  remnant: boolean
  splitLot: boolean
  unitCost: number
  clearanceTagged: boolean
}

export interface RegionalStock {
  warehouse: RegionId
  sku: string
  productName: string
  format: string
  dyeLot: string
  shade: string
  caliber: string
  sqftAvailable: number
  bayId: string
}

export interface BreakageEvent {
  id: string
  at: string
  sku: string
  productName: string
  bayId: string
  sqft: number
  note: string
}

export interface TransferRequest {
  id: string
  at: string
  sku: string
  productName: string
  from: RegionId
  to: WarehouseId
  sqft: number
  dyeLot: string
  exactMatch: boolean
}

export interface Toast {
  id: string
  message: string
}

export interface InboundPo {
  po: string
  sku: string
  productName: string
  eta: string
  cartons: number
  origin: string
}
