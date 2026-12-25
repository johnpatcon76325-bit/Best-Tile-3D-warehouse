import { Boxes, GitCompareArrows, Layers3, Radio } from 'lucide-react'
import { WAREHOUSE_LABELS } from '../data/layout'
import { useWarehouse } from '../store/WarehouseContext'
import type { TabId } from '../types'

const TABS: { id: TabId; label: string; short: string; icon: typeof Boxes }[] = [
  { id: 'warehouse', label: '3D Warehouse', short: '3D', icon: Boxes },
  { id: 'transfers', label: 'Regional Transfers', short: 'Transfers', icon: GitCompareArrows },
  { id: 'dyelot', label: 'Dye-Lot & Remnants', short: 'Dye-Lot', icon: Layers3 },
  { id: 'pulse', label: 'Branch Pulse', short: 'Pulse', icon: Radio },
]

export function AppHeader() {
  const { tab, setTab, warehouse } = useWarehouse()

  return (
    <header className="z-30 flex min-h-14 shrink-0 flex-wrap items-center gap-2 border-b border-line bg-[#0c1117]/95 px-3 py-2 backdrop-blur md:h-14 md:flex-nowrap md:px-5 md:py-0">
      <div className="flex min-w-0 items-center gap-2 md:gap-3">
        <div className="grid h-8 w-8 grid-cols-2 gap-0.5 overflow-hidden rounded-md">
          <span className="bg-sand" />
          <span className="bg-copper" />
          <span className="bg-slate-500" />
          <span className="bg-emerald-600" />
        </div>
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold tracking-wide text-white">Best Tile</div>
          <div className="truncate text-[11px] text-muted">{WAREHOUSE_LABELS[warehouse]} Branch · Regional Ops</div>
        </div>
        <span className="rounded-full border border-copper/40 bg-copper/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-copper">
          Sample Data · Prototype
        </span>
      </div>

      <nav className="flex w-full items-center gap-1 overflow-x-auto md:ml-auto md:w-auto md:max-w-none">
        {TABS.map((item) => {
          const Icon = item.icon
          const active = tab === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition md:px-3 md:text-sm ${
                active ? 'bg-copper text-white shadow-lg shadow-copper/20' : 'text-muted hover:bg-raised hover:text-white'
              }`}
            >
              <Icon size={15} />
              <span className="md:hidden">{item.short}</span>
              <span className="hidden md:inline">{item.label}</span>
            </button>
          )
        })}
      </nav>
    </header>
  )
}
