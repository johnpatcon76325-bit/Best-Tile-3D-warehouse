import { X } from 'lucide-react'
import { availableSqft, formatNumber } from '../../lib/format'
import { bayCover, colorForLens, LENS_COPY, STATUS_HEX, STATUS_LABEL } from '../../lib/status'
import { useWarehouse } from '../../store/WarehouseContext'

export function BayInspector() {
  const {
    selectedBay,
    selectBay,
    lens,
    pullOrder,
    receiveRestock,
    toggleQc,
    flagRemnant,
    checkRegionalTransfer,
  } = useWarehouse()

  if (!selectedBay) return null

  const cover = bayCover(selectedBay)
  const status = colorForLens(selectedBay, lens)
  const available = availableSqft(selectedBay.sqftOnHand, selectedBay.committedSqft)
  const unit = selectedBay.uom === 'sqft' ? 'sq ft' : selectedBay.uom

  return (
    <aside className="absolute inset-x-0 bottom-0 z-20 max-h-[58vh] overflow-y-auto rounded-t-2xl border border-white/10 bg-[#10161e]/96 p-4 shadow-2xl backdrop-blur-md md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[380px] md:rounded-none md:border-y-0 md:border-r-0">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <div className="font-mono text-xs text-copper">{selectedBay.id}</div>
          <h2 className="text-lg font-semibold text-white">{selectedBay.productName}</h2>
          <p className="text-sm text-muted">{selectedBay.format}</p>
        </div>
        <button
          type="button"
          onClick={() => selectBay(null)}
          className="rounded-lg border border-white/10 p-1.5 text-muted hover:text-white"
          aria-label="Close inspector"
        >
          <X size={16} />
        </button>
      </div>

      <div className="mb-4 flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 py-2">
        <span className="h-3 w-3 rounded-full" style={{ background: STATUS_HEX[status] }} />
        <div>
          <div className="text-xs font-semibold text-white">{STATUS_LABEL[lens][status]}</div>
          <div className="text-[11px] text-muted">{LENS_COPY[lens].title} lens</div>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-2 text-sm">
        <Metric label="SKU" value={selectedBay.sku} mono />
        <Metric label="Dye Lot" value={selectedBay.dyeLot} mono />
        <Metric label="Shade / Caliber" value={`${selectedBay.shade} · ${selectedBay.caliber}`} />
        <Metric label="Days of Cover" value={cover >= 99 ? '99+' : cover.toFixed(1)} />
        <Metric label="On-Hand" value={`${formatNumber(selectedBay.sqftOnHand)} ${unit}`} />
        <Metric label="Cartons / Pallets" value={`${selectedBay.cartons} / ${selectedBay.pallets}`} />
        <Metric label="Committed" value={`${formatNumber(selectedBay.committedSqft)} ${unit}`} />
        <Metric label="Available" value={`${formatNumber(available)} ${unit}`} />
        <Metric label="30-Day Velocity" value={`${formatNumber(selectedBay.velocity30d)} ${unit}`} />
        <Metric label="Aging" value={`${selectedBay.agingDays} days`} />
        <Metric label="Next Inbound PO" value={selectedBay.nextPo} mono />
        <Metric label="ETA" value={selectedBay.eta} />
      </dl>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Action label="Pull Order" onClick={() => pullOrder(selectedBay.id)} />
        <Action label="Receive Restock" onClick={() => receiveRestock(selectedBay.id)} />
        <Action label={selectedBay.qcHold ? 'Release QC Hold' : 'Toggle QC Hold'} onClick={() => toggleQc(selectedBay.id)} />
        <Action label={selectedBay.remnant ? 'Clear Remnant' : 'Flag Remnant'} onClick={() => flagRemnant(selectedBay.id)} />
        <button
          type="button"
          onClick={() => checkRegionalTransfer(selectedBay.id)}
          className="col-span-2 rounded-xl bg-copper px-3 py-2 text-sm font-semibold text-white hover:bg-[#e0894c]"
        >
          Check Regional Transfer
        </button>
      </div>
    </aside>
  )
}

function Metric({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="rounded-xl border border-white/8 bg-raised/70 px-3 py-2">
      <div className="text-[10px] uppercase tracking-[0.14em] text-muted">{label}</div>
      <div className={`mt-0.5 text-sm text-white ${mono ? 'font-mono text-xs' : 'font-medium'}`}>{value}</div>
    </div>
  )
}

function Action({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-xl border border-white/10 bg-raised px-3 py-2 text-sm font-medium text-white hover:border-copper/50"
    >
      {label}
    </button>
  )
}
