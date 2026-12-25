import { useMemo, useState } from 'react'
import { ArrowRightLeft } from 'lucide-react'
import { WAREHOUSE_LABELS } from '../../data/layout'
import { regionalStockFromBays } from '../../data/generateInventory'
import { bayCover, stockColor } from '../../lib/status'
import { formatSqft } from '../../lib/format'
import { useWarehouse } from '../../store/WarehouseContext'
import type { RegionId } from '../../types'

const SOURCES: RegionId[] = ['durham', 'greensboro', 'charlotte']

export function RegionalTransfers() {
  const { bays, greensboro, transferSku, setTransferSku, requestTransfer, transferRequests } = useWarehouse()
  const raleigh = useMemo(() => bays.filter((bay) => bay.warehouse === 'raleigh'), [bays])
  const lowStock = useMemo(() => {
    const map = new Map<string, (typeof raleigh)[number]>()
    for (const bay of raleigh) {
      if (bay.aisle === 'WC') continue
      const existing = map.get(bay.sku)
      if (!existing || bayCover(bay) < bayCover(existing)) map.set(bay.sku, bay)
    }
    return [...map.values()]
      .filter((bay) => stockColor(bay) === 'red' || stockColor(bay) === 'orange' || bayCover(bay) < 12)
      .sort((a, b) => bayCover(a) - bayCover(b))
  }, [raleigh])

  const [sku, setSku] = useState(transferSku ?? lowStock[0]?.sku ?? '')
  const activeSku = transferSku ?? sku
  const sourceBay = useMemo(() => {
    const skuBays = raleigh.filter((bay) => bay.sku === activeSku && bay.aisle !== 'WC')
    if (skuBays.length === 0) return lowStock[0]
    return skuBays.reduce((worst, bay) => (bayCover(bay) < bayCover(worst) ? bay : worst))
  }, [raleigh, activeSku, lowStock])
  const raleighOnHand = useMemo(
    () => raleigh.filter((bay) => bay.sku === sourceBay?.sku && bay.aisle !== 'WC').reduce((sum, bay) => sum + bay.sqftOnHand, 0),
    [raleigh, sourceBay],
  )

  const matches = useMemo(() => {
    if (!sourceBay) return []
    const durham = regionalStockFromBays(bays, 'durham')
    const charlotte = regionalStockFromBays(bays, 'charlotte')
    const pool = [...durham, ...greensboro, ...charlotte].filter((row) => row.sku === sourceBay.sku && row.sqftAvailable > 0)
    return pool
      .map((row) => ({
        ...row,
        exact: row.dyeLot === sourceBay.dyeLot && row.caliber === sourceBay.caliber,
      }))
      .sort((a, b) => Number(b.exact) - Number(a.exact) || b.sqftAvailable - a.sqftAvailable)
  }, [bays, greensboro, sourceBay])

  return (
    <div className="h-full overflow-y-auto bg-ink p-4 md:p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-5">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-copper">Regional Transfers</div>
          <h1 className="text-2xl font-semibold text-white">Cover Raleigh from sister branches</h1>
          <p className="mt-1 max-w-3xl text-sm text-muted">
            Sample inventory across Durham, Greensboro, and Charlotte. Exact dye-lot and caliber matches are flagged so a
            transfer does not mix shade on a job.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
          <section className="rounded-2xl border border-line bg-panel p-3">
            <div className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Low-stock Raleigh SKUs</div>
            <div className="flex max-h-[62vh] flex-col gap-1 overflow-y-auto">
              {lowStock.map((bay) => (
                <button
                  key={bay.sku}
                  type="button"
                  onClick={() => {
                    setSku(bay.sku)
                    setTransferSku(bay.sku)
                  }}
                  className={`rounded-xl px-3 py-2 text-left ${
                    activeSku === bay.sku ? 'bg-copper/20 text-white' : 'hover:bg-raised'
                  }`}
                >
                  <div className="text-sm font-medium">{bay.productName}</div>
                  <div className="font-mono text-[11px] text-muted">
                    {bay.sku} · {bayCover(bay).toFixed(1)} days
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-panel p-4">
            {sourceBay ? (
              <>
                <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <div className="font-mono text-xs text-copper">{sourceBay.sku}</div>
                    <h2 className="text-xl font-semibold">{sourceBay.productName}</h2>
                    <p className="text-sm text-muted">
                      Raleigh lot {sourceBay.dyeLot} · Shade {sourceBay.shade} · Caliber {sourceBay.caliber}
                    </p>
                  </div>
                  <div className="rounded-xl bg-raised px-3 py-2 text-sm">
                    Cover {bayCover(sourceBay).toFixed(1)} days · {formatSqft(raleighOnHand)} on hand
                  </div>
                </div>

                <div className="grid gap-3">
                  {SOURCES.map((region) => {
                    const rows = matches.filter((row) => row.warehouse === region)
                    return (
                      <div key={region} className="rounded-xl border border-line bg-raised/50 p-3">
                        <div className="mb-2 text-sm font-semibold">{WAREHOUSE_LABELS[region]}</div>
                        {rows.length === 0 ? (
                          <div className="text-sm text-muted">No matching on-hand for this SKU.</div>
                        ) : (
                          <div className="flex flex-col gap-2">
                            {rows.slice(0, 4).map((row) => (
                              <div key={`${row.bayId}-${row.dyeLot}`} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-panel px-3 py-2">
                                <div>
                                  <div className="font-mono text-xs text-muted">{row.bayId}</div>
                                  <div className="text-sm">
                                    {formatSqft(row.sqftAvailable)} · {row.dyeLot} · {row.caliber}
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span
                                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                                      row.exact ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'
                                    }`}
                                  >
                                    {row.exact ? 'Exact Dye-Lot & Caliber Match' : 'Different Lot — Shade Warning'}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      requestTransfer({
                                        sku: sourceBay.sku,
                                        productName: sourceBay.productName,
                                        from: region,
                                        to: 'raleigh',
                                        sqft: Math.min(row.sqftAvailable, 240),
                                        dyeLot: row.dyeLot,
                                        exactMatch: row.exact,
                                      })
                                    }
                                    className="flex items-center gap-1 rounded-lg bg-copper px-2.5 py-1.5 text-xs font-semibold text-white"
                                  >
                                    <ArrowRightLeft size={13} />
                                    Request Transfer
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </>
            ) : (
              <div className="text-sm text-muted">No low-stock SKUs in the current sample set.</div>
            )}
          </section>
        </div>

        <section className="rounded-2xl border border-line bg-panel p-4">
          <h3 className="mb-2 text-sm font-semibold">Simulated transfer requests</h3>
          {transferRequests.length === 0 ? (
            <p className="text-sm text-muted">No requests yet. Use Request Transfer on a sister-branch row.</p>
          ) : (
            <div className="flex flex-col gap-2">
              {transferRequests.map((request) => (
                <div key={request.id} className="flex flex-wrap justify-between gap-2 rounded-lg bg-raised px-3 py-2 text-sm">
                  <span>
                    {request.at} · {request.productName} · {formatSqft(request.sqft)} from {WAREHOUSE_LABELS[request.from]}
                  </span>
                  <span className={request.exactMatch ? 'text-emerald-300' : 'text-amber-300'}>
                    {request.exactMatch ? 'Exact match' : 'Shade warning'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
