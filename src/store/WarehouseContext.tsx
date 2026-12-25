import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react'
import { generateAllWarehouses, generateGreensboroStock } from '../data/generateInventory'
import { availableSqft } from '../lib/format'
import type {
  Bay,
  BreakageEvent,
  CameraPreset,
  LensId,
  RegionalStock,
  StatusColor,
  TabId,
  Toast,
  TransferRequest,
  WarehouseId,
} from '../types'

interface State {
  bays: Bay[]
  greensboro: RegionalStock[]
  warehouse: WarehouseId
  tab: TabId
  lens: LensId
  colorFilter: StatusColor | null
  search: string
  selectedBayId: string | null
  hoveredBayId: string | null
  cameraPreset: CameraPreset
  cameraNonce: number
  autoRotate: boolean
  transferSku: string | null
  transferRequests: TransferRequest[]
  breakageLog: BreakageEvent[]
  toasts: Toast[]
}

type Action =
  | { type: 'setWarehouse'; warehouse: WarehouseId }
  | { type: 'setTab'; tab: TabId }
  | { type: 'setLens'; lens: LensId }
  | { type: 'setColorFilter'; color: StatusColor | null }
  | { type: 'setSearch'; search: string }
  | { type: 'selectBay'; id: string | null }
  | { type: 'hoverBay'; id: string | null }
  | { type: 'setCamera'; preset: CameraPreset }
  | { type: 'toggleAutoRotate' }
  | { type: 'setTransferSku'; sku: string | null }
  | { type: 'pullOrder'; bayId: string }
  | { type: 'receiveRestock'; bayId: string }
  | { type: 'toggleQc'; bayId: string }
  | { type: 'flagRemnant'; bayId: string }
  | { type: 'tagClearance'; bayId: string }
  | { type: 'requestTransfer'; request: Omit<TransferRequest, 'id' | 'at'> }
  | { type: 'logBreakage' }
  | { type: 'dismissToast'; id: string }

function nowLabel(): string {
  return new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}

function uid(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`
}

function updateBay(bays: Bay[], bayId: string, updater: (bay: Bay) => Bay): Bay[] {
  return bays.map((bay) => (bay.id === bayId ? updater(bay) : bay))
}

function recalcCartons(bay: Bay): Bay {
  const perCarton = Math.max(bay.sqftPerCarton, 0.1)
  return {
    ...bay,
    cartons: Math.max(0, Math.round(bay.sqftOnHand / perCarton)),
    pallets: Math.max(bay.sqftOnHand > 0 ? 1 : 0, Math.ceil(bay.sqftOnHand / (perCarton * 32))),
  }
}

function toast(state: State, message: string): Toast[] {
  return [...state.toasts, { id: uid('toast'), message }]
}

const seededBays = generateAllWarehouses()

const initialState: State = {
  bays: seededBays,
  greensboro: generateGreensboroStock(seededBays),
  warehouse: 'raleigh',
  tab: 'warehouse',
  lens: 'stock',
  colorFilter: null,
  search: '',
  selectedBayId: null,
  hoveredBayId: null,
  cameraPreset: 'iso',
  cameraNonce: 0,
  autoRotate: false,
  transferSku: null,
  transferRequests: [],
  breakageLog: [
    {
      id: 'brk-seed-1',
      at: '8:14 AM',
      sku: 'BT-POR-2448-CALG',
      productName: 'Calacatta Gold Matte Porcelain',
      bayId: 'RAL-A03-L1',
      sqft: 15.5,
      note: 'Showroom sample chip during contractor pull',
    },
    {
      id: 'brk-seed-2',
      at: '10:02 AM',
      sku: 'BT-STN-1224-CAR',
      productName: 'Carrara White Marble',
      bayId: 'RAL-C04-L2',
      sqft: 10,
      note: 'Corner crack found on remnant inspection',
    },
  ],
  toasts: [],
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'setWarehouse':
      return { ...state, warehouse: action.warehouse, selectedBayId: null, hoveredBayId: null }
    case 'setTab':
      return { ...state, tab: action.tab }
    case 'setLens':
      return { ...state, lens: action.lens, colorFilter: null }
    case 'setColorFilter':
      return { ...state, colorFilter: action.color }
    case 'setSearch':
      return { ...state, search: action.search }
    case 'selectBay':
      return { ...state, selectedBayId: action.id }
    case 'hoverBay':
      return { ...state, hoveredBayId: action.id }
    case 'setCamera':
      return { ...state, cameraPreset: action.preset, cameraNonce: state.cameraNonce + 1 }
    case 'toggleAutoRotate':
      return { ...state, autoRotate: !state.autoRotate }
    case 'setTransferSku':
      return { ...state, transferSku: action.sku, tab: 'transfers' }
    case 'pullOrder': {
      const bay = state.bays.find((item) => item.id === action.bayId)
      if (!bay) return state
      const pull = Math.min(
        availableSqft(bay.sqftOnHand, bay.committedSqft),
        Math.max(bay.sqftPerCarton * 4, 48),
      )
      if (pull <= 0) {
        return { ...state, toasts: toast(state, `${bay.id} has no available stock to pull.`) }
      }
      return {
        ...state,
        bays: updateBay(state.bays, action.bayId, (item) =>
          recalcCartons({
            ...item,
            sqftOnHand: Math.max(0, item.sqftOnHand - pull),
            committedSqft: item.committedSqft + Math.round(pull * 0.35),
          }),
        ),
        toasts: toast(state, `Pulled ${Math.round(pull)} from ${bay.id}. Cover updated live.`),
      }
    }
    case 'receiveRestock': {
      const bay = state.bays.find((item) => item.id === action.bayId)
      if (!bay) return state
      const add = Math.round(bay.sqftPerCarton * 16)
      return {
        ...state,
        bays: updateBay(state.bays, action.bayId, (item) =>
          recalcCartons({
            ...item,
            sqftOnHand: item.sqftOnHand + add,
            remnant: false,
            agingDays: 2,
            turnover: item.turnover === 'dead' ? 'steady' : item.turnover,
          }),
        ),
        toasts: toast(state, `Received restock into ${bay.id}: +${add}.`),
      }
    }
    case 'toggleQc': {
      const bay = state.bays.find((item) => item.id === action.bayId)
      if (!bay) return state
      return {
        ...state,
        bays: updateBay(state.bays, action.bayId, (item) => ({ ...item, qcHold: !item.qcHold })),
        toasts: toast(state, bay.qcHold ? `${bay.id} released from QC hold.` : `${bay.id} placed on QC hold.`),
      }
    }
    case 'flagRemnant': {
      const bay = state.bays.find((item) => item.id === action.bayId)
      if (!bay) return state
      return {
        ...state,
        bays: updateBay(state.bays, action.bayId, (item) => ({
          ...item,
          remnant: !item.remnant,
          turnover: !item.remnant ? 'dead' : 'steady',
        })),
        toasts: toast(state, bay.remnant ? `${bay.id} remnant flag cleared.` : `${bay.id} flagged as remnant.`),
      }
    }
    case 'tagClearance': {
      const bay = state.bays.find((item) => item.id === action.bayId)
      if (!bay) return state
      return {
        ...state,
        bays: updateBay(state.bays, action.bayId, (item) => ({ ...item, clearanceTagged: true })),
        toasts: toast(state, `${bay.id} tagged for contractor clearance.`),
      }
    }
    case 'requestTransfer':
      return {
        ...state,
        transferRequests: [{ ...action.request, id: uid('xfer'), at: nowLabel() }, ...state.transferRequests],
        toasts: toast(state, `Transfer requested: ${action.request.sku} from ${action.request.from} → Raleigh.`),
      }
    case 'logBreakage': {
      const pool = state.bays.filter((bay) => bay.warehouse === 'raleigh' && bay.sqftOnHand > 20)
      const bay = pool[Math.floor(Math.random() * pool.length)]
      if (!bay) return state
      const sqft = Math.round(bay.sqftPerCarton * (1 + Math.floor(Math.random() * 2)))
      return {
        ...state,
        bays: updateBay(state.bays, bay.id, (item) =>
          recalcCartons({ ...item, sqftOnHand: Math.max(0, item.sqftOnHand - sqft) }),
        ),
        breakageLog: [
          {
            id: uid('brk'),
            at: nowLabel(),
            sku: bay.sku,
            productName: bay.productName,
            bayId: bay.id,
            sqft,
            note: 'Sample breakage logged from branch floor',
          },
          ...state.breakageLog,
        ],
        toasts: toast(state, `Logged ${sqft} sample breakage on ${bay.id}.`),
      }
    }
    case 'dismissToast':
      return { ...state, toasts: state.toasts.filter((toastItem) => toastItem.id !== action.id) }
    default:
      return state
  }
}

interface Store extends State {
  visibleBays: Bay[]
  selectedBay: Bay | null
  hoveredBay: Bay | null
  setWarehouse: (warehouse: WarehouseId) => void
  setTab: (tab: TabId) => void
  setLens: (lens: LensId) => void
  setColorFilter: (color: StatusColor | null) => void
  setSearch: (search: string) => void
  selectBay: (id: string | null) => void
  hoverBay: (id: string | null) => void
  setCamera: (preset: CameraPreset) => void
  toggleAutoRotate: () => void
  setTransferSku: (sku: string | null) => void
  pullOrder: (bayId: string) => void
  receiveRestock: (bayId: string) => void
  toggleQc: (bayId: string) => void
  flagRemnant: (bayId: string) => void
  tagClearance: (bayId: string) => void
  requestTransfer: (request: Omit<TransferRequest, 'id' | 'at'>) => void
  logBreakage: () => void
  dismissToast: (id: string) => void
  checkRegionalTransfer: (bayId: string) => void
}

const WarehouseContext = createContext<Store | null>(null)

export function WarehouseProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  const visibleBays = useMemo(
    () => state.bays.filter((bay) => bay.warehouse === state.warehouse),
    [state.bays, state.warehouse],
  )
  const selectedBay = visibleBays.find((bay) => bay.id === state.selectedBayId) ?? null
  const hoveredBay = visibleBays.find((bay) => bay.id === state.hoveredBayId) ?? null

  const value: Store = {
    ...state,
    visibleBays,
    selectedBay,
    hoveredBay,
    setWarehouse: (warehouse) => dispatch({ type: 'setWarehouse', warehouse }),
    setTab: (tab) => dispatch({ type: 'setTab', tab }),
    setLens: (lens) => dispatch({ type: 'setLens', lens }),
    setColorFilter: (color) => dispatch({ type: 'setColorFilter', color }),
    setSearch: (search) => dispatch({ type: 'setSearch', search }),
    selectBay: (id) => dispatch({ type: 'selectBay', id }),
    hoverBay: (id) => dispatch({ type: 'hoverBay', id }),
    setCamera: (preset) => dispatch({ type: 'setCamera', preset }),
    toggleAutoRotate: () => dispatch({ type: 'toggleAutoRotate' }),
    setTransferSku: (sku) => dispatch({ type: 'setTransferSku', sku }),
    pullOrder: (bayId) => dispatch({ type: 'pullOrder', bayId }),
    receiveRestock: (bayId) => dispatch({ type: 'receiveRestock', bayId }),
    toggleQc: (bayId) => dispatch({ type: 'toggleQc', bayId }),
    flagRemnant: (bayId) => dispatch({ type: 'flagRemnant', bayId }),
    tagClearance: (bayId) => dispatch({ type: 'tagClearance', bayId }),
    requestTransfer: (request) => dispatch({ type: 'requestTransfer', request }),
    logBreakage: () => dispatch({ type: 'logBreakage' }),
    dismissToast: (id) => dispatch({ type: 'dismissToast', id }),
    checkRegionalTransfer: (bayId) => {
      const bay = state.bays.find((item) => item.id === bayId)
      if (bay) dispatch({ type: 'setTransferSku', sku: bay.sku })
    },
  }

  return <WarehouseContext.Provider value={value}>{children}</WarehouseContext.Provider>
}

export function useWarehouse(): Store {
  const ctx = useContext(WarehouseContext)
  if (!ctx) throw new Error('useWarehouse must be used within WarehouseProvider')
  return ctx
}
