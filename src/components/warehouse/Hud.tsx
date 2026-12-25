import { useMemo, useState } from 'react'
import { ChevronDown, RotateCcw, Search } from 'lucide-react'
import { WAREHOUSE_LABELS } from '../../data/layout'
import { colorForLens, LENS_COPY, matchesSearch, STATUS_HEX, STATUS_LABEL } from '../../lib/status'
import { useWarehouse } from '../../store/WarehouseContext'
import type { CameraPreset, LensId, StatusColor, WarehouseId } from '../../types'

const LENSES: LensId[] = ['stock', 'turnover', 'lots']
const COLORS: StatusColor[] = ['green', 'yellow', 'orange', 'red']
const CAMERAS: { id: CameraPreset; label: string }[] = [
  { id: 'iso', label: '3D Isometric' },
  { id: 'top', label: 'Top-Down 2D' },
  { id: 'aisle', label: 'Aisle View' },
  { id: 'dock', label: 'Will-Call Dock' },
  { id: 'reset', label: 'Reset' },
]
const WAREHOUSES: WarehouseId[] = ['raleigh', 'durham', 'charlotte']

export function Hud() {
  const {
    lens,
    setLens,
    colorFilter,
    setColorFilter,
    search,
    setSearch,
    warehouse,
    setWarehouse,
    cameraPreset,
    setCamera,
    autoRotate,
    toggleAutoRotate,
    hoveredBay,
    visibleBays,
    selectedBay,
  } = useWarehouse()
  const [filtersOpen, setFiltersOpen] = useState(false)

  const matchCount = useMemo(() => {
    return visibleBays.filter((bay) => {
      const status = colorForLens(bay, lens)
      const searchHit = matchesSearch(bay, search)
      const colorHit = !colorFilter || colorFilter === status
      return searchHit && colorHit
    }).length
  }, [visibleBays, lens, search, colorFilter])

  const filtering = Boolean(search.trim() || colorFilter)

  return (
    <div
      className={`pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-3 md:p-4 ${
        selectedBay ? 'md:pr-[396px]' : ''
      }`}
    >
      <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
        <div className="pointer-events-auto w-full max-w-xl rounded-2xl border border-white/10 bg-[#0d131b]/88 p-3 shadow-2xl backdrop-blur-md">
          <button
            type="button"
            className="mb-2 flex w-full items-center justify-between md:hidden"
            onClick={() => setFiltersOpen((open) => !open)}
          >
            <div className="text-left">
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-copper">Lens</div>
              <div className="text-sm font-semibold text-white">{LENS_COPY[lens].title}</div>
            </div>
            <ChevronDown size={16} className={`text-muted transition ${filtersOpen ? 'rotate-180' : ''}`} />
          </button>

          <div className={`${filtersOpen ? 'block' : 'hidden'} md:block`}>
            <div className="mb-2 hidden items-center justify-between gap-2 md:flex">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-copper">Lens</div>
                <div className="text-sm font-semibold text-white">{LENS_COPY[lens].title}</div>
              </div>
              <div className="text-right text-[11px] text-muted">{LENS_COPY[lens].hint}</div>
            </div>
            <div className="mb-3 grid grid-cols-3 gap-1 rounded-xl bg-black/30 p-1">
              {LENSES.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setLens(id)}
                  className={`rounded-lg px-2 py-1.5 text-[11px] font-semibold md:text-xs ${
                    lens === id ? 'bg-white text-ink' : 'text-muted hover:text-white'
                  }`}
                >
                  {LENS_COPY[id].title}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {COLORS.map((color) => {
                const active = colorFilter === color
                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setColorFilter(active ? null : color)}
                    className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                      active ? 'border-white bg-white/10 text-white' : 'border-white/10 text-muted hover:text-white'
                    }`}
                  >
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: STATUS_HEX[color] }} />
                    {STATUS_LABEL[lens][color]}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="pointer-events-auto flex w-full max-w-md flex-col gap-2">
          <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0d131b]/88 px-3 py-2 shadow-xl backdrop-blur-md">
            <Search size={16} className="text-muted" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search SKU, tile name, or dye lot"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-muted"
            />
          </label>
          <div className="flex flex-wrap items-center gap-1.5">
            {WAREHOUSES.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setWarehouse(id)}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  warehouse === id ? 'bg-copper text-white' : 'border border-white/10 bg-[#0d131b]/80 text-muted hover:text-white'
                }`}
              >
                {WAREHOUSE_LABELS[id]}
              </button>
            ))}
            {filtering ? (
              <span className="rounded-full border border-white/10 bg-[#0d131b]/80 px-2.5 py-1 text-[11px] text-white">
                {matchCount} bays spotlighted
              </span>
            ) : null}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div className="pointer-events-auto flex flex-wrap gap-1.5">
          {CAMERAS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCamera(item.id)}
              className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold md:text-xs ${
                cameraPreset === item.id && item.id !== 'reset'
                  ? 'border-copper bg-copper/20 text-white'
                  : 'border-white/10 bg-[#0d131b]/85 text-muted hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={toggleAutoRotate}
            className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold md:text-xs ${
              autoRotate ? 'border-copper bg-copper/20 text-white' : 'border-white/10 bg-[#0d131b]/85 text-muted hover:text-white'
            }`}
          >
            <RotateCcw size={13} />
            360° Auto-Rotate
          </button>
        </div>

        {hoveredBay ? (
          <div className="pointer-events-none max-w-sm rounded-xl border border-white/10 bg-[#0d131b]/92 px-3 py-2 text-xs shadow-xl backdrop-blur-md">
            <div className="font-mono text-[11px] text-copper">{hoveredBay.id}</div>
            <div className="font-semibold text-white">{hoveredBay.productName}</div>
            <div className="text-muted">
              {hoveredBay.sku} · Lot {hoveredBay.dyeLot} · {hoveredBay.sqftOnHand} on hand
            </div>
          </div>
        ) : (
          <div className="hidden text-[11px] text-muted md:block">Drag to orbit · Right-drag to pan · Scroll to zoom · Click a bay</div>
        )}
      </div>
    </div>
  )
}
