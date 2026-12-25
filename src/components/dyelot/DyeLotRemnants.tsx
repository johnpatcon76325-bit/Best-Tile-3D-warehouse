import { useMemo, useState } from 'react'
import { formatSqft } from '../../lib/format'
import { useWarehouse } from '../../store/WarehouseContext'

type FilterId = 'all' | 'split' | 'remnant' | 'aging'

export function DyeLotRemnants() {
  const { visibleBays, tagClearance, selectBay, setTab } = useWarehouse()
  const [filter, setFilter] = useState<FilterId>('all')

  const rows = useMemo(() => {
    return visibleBays.filter((bay) => {
      const split = bay.splitLot
      const remnant = bay.remnant || bay.sqftOnHand < 150
      const aging = bay.agingDays >= 90
      if (filter === 'split') return split
      if (filter === 'remnant') return remnant && bay.sqftOnHand < 150
      if (filter === 'aging') return aging
      return split || (remnant && bay.sqftOnHand < 150) || aging
    })
  }, [visibleBays, filter])

  return (
    <div className="h-full overflow-y-auto bg-ink p-4 md:p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-copper">Dye-Lot & Remnants</div>
          <h1 className="text-2xl font-semibold">Split lots, orphans, and aging pallets</h1>
          <p className="mt-1 text-sm text-muted">
            Live sample view of the active warehouse. Tag remnants for contractor clearance without leaving the prototype.
          </p>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {(
            [
              ['all', 'All exceptions'],
              ['split', 'Split dye-lots'],
              ['remnant', '<150 sq ft remnants'],
              ['aging', '90+ day aging'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                filter === id ? 'bg-copper text-white' : 'border border-line bg-panel text-muted hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-2xl border border-line bg-panel">
          <div className="hidden grid-cols-[1.1fr_1.4fr_0.8fr_0.7fr_0.7fr_1fr] gap-2 border-b border-line px-4 py-2 text-[11px] uppercase tracking-[0.12em] text-muted md:grid">
            <span>Bay</span>
            <span>Product</span>
            <span>Lot / Shade</span>
            <span>On-hand</span>
            <span>Aging</span>
            <span>Action</span>
          </div>
          {rows.map((bay) => (
            <div
              key={bay.id}
              className="grid gap-2 border-b border-line/70 px-4 py-3 text-sm md:grid-cols-[1.1fr_1.4fr_0.8fr_0.7fr_0.7fr_1fr] md:items-center"
            >
              <button
                type="button"
                className="text-left font-mono text-xs text-copper"
                onClick={() => {
                  selectBay(bay.id)
                  setTab('warehouse')
                }}
              >
                {bay.id}
              </button>
              <div>
                <div className="font-medium">{bay.productName}</div>
                <div className="text-xs text-muted">{bay.sku}</div>
              </div>
              <div>
                {bay.dyeLot} · {bay.shade}
                {bay.splitLot ? <div className="text-[11px] text-amber-300">Split dye-lot</div> : null}
              </div>
              <div>{formatSqft(bay.sqftOnHand)}</div>
              <div>{bay.agingDays} days</div>
              <div>
                {bay.clearanceTagged ? (
                  <span className="text-xs font-semibold text-emerald-300">Tagged for clearance</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => tagClearance(bay.id)}
                    className="rounded-lg border border-line px-2.5 py-1.5 text-xs font-semibold hover:border-copper"
                  >
                    Tag for Contractor Clearance
                  </button>
                )}
              </div>
            </div>
          ))}
          {rows.length === 0 ? <div className="px-4 py-8 text-sm text-muted">No rows match this filter.</div> : null}
        </div>
      </div>
    </div>
  )
}
