import { useMemo } from 'react'
import { inboundFromBays } from '../../data/generateInventory'
import { formatMoney, formatSqft } from '../../lib/format'
import { bayCover, stockColor } from '../../lib/status'
import { useWarehouse } from '../../store/WarehouseContext'

export function BranchPulse() {
  const { visibleBays, warehouse, breakageLog, logBreakage } = useWarehouse()

  const kpis = useMemo(() => {
    const rack = visibleBays.filter((bay) => bay.aisle !== 'WC')
    const healthy = rack.filter((bay) => bayCover(bay) >= 10).length
    const fillRate = rack.length ? (healthy / rack.length) * 100 : 0
    const critical = rack.filter((bay) => stockColor(bay) === 'red').length
    const willCall = visibleBays.filter((bay) => bay.aisle === 'WC').reduce((sum, bay) => sum + bay.committedSqft, 0)
    const remnantValue = visibleBays
      .filter((bay) => bay.remnant || bay.agingDays >= 90)
      .reduce((sum, bay) => sum + bay.sqftOnHand * bay.unitCost, 0)
    return { fillRate, critical, willCall, remnantValue }
  }, [visibleBays])

  const inbound = useMemo(() => inboundFromBays(visibleBays), [visibleBays])

  return (
    <div className="h-full overflow-y-auto bg-ink p-4 md:p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-copper">Branch Pulse</div>
            <h1 className="text-2xl font-semibold capitalize">{warehouse} live sample KPIs</h1>
            <p className="mt-1 text-sm text-muted">Cards recalculate from the same inventory driving the 3D bays.</p>
          </div>
          <button
            type="button"
            onClick={logBreakage}
            className="rounded-xl bg-copper px-4 py-2 text-sm font-semibold text-white"
          >
            + Log Sample Breakage
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Kpi label="Fill rate" value={`${kpis.fillRate.toFixed(1)}%`} hint="Bays with ≥10 days cover" />
          <Kpi label="Critical bays" value={String(kpis.critical)} hint="Stockout risk under 5 days" />
          <Kpi label="Will-call committed" value={formatSqft(kpis.willCall)} hint="Staged for contractor pickup" />
          <Kpi label="Aging remnant value" value={formatMoney(kpis.remnantValue)} hint="Remnant or 90+ day pallets" />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <section className="rounded-2xl border border-line bg-panel p-4">
            <h2 className="mb-3 text-sm font-semibold">Incoming containers / PO ETAs</h2>
            <div className="flex flex-col gap-2">
              {inbound.map((po) => (
                <div key={po.po} className="flex items-center justify-between rounded-xl bg-raised px-3 py-2 text-sm">
                  <div>
                    <div className="font-mono text-xs text-copper">{po.po}</div>
                    <div>{po.productName}</div>
                    <div className="text-xs text-muted">
                      {po.origin} · {po.cartons} cartons
                    </div>
                  </div>
                  <div className="text-right text-xs text-muted">ETA {po.eta}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-panel p-4">
            <h2 className="mb-3 text-sm font-semibold">Sample breakage tracker</h2>
            <div className="flex flex-col gap-2">
              {breakageLog.map((event) => (
                <div key={event.id} className="rounded-xl bg-raised px-3 py-2 text-sm">
                  <div className="flex justify-between gap-2">
                    <span className="font-medium">{event.productName}</span>
                    <span className="text-xs text-muted">{event.at}</span>
                  </div>
                  <div className="text-xs text-muted">
                    {event.bayId} · {event.sqft} · {event.note}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

function Kpi({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-2xl border border-line bg-panel p-4">
      <div className="text-[11px] uppercase tracking-[0.14em] text-muted">{label}</div>
      <div className="mt-1 text-2xl font-semibold text-white">{value}</div>
      <div className="mt-1 text-xs text-muted">{hint}</div>
    </div>
  )
}
