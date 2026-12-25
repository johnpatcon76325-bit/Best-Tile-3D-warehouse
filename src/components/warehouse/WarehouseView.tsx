import { BayInspector } from './BayInspector'
import { Hud } from './Hud'
import { WarehouseCanvas } from './WarehouseCanvas'

export function WarehouseView() {
  return (
    <div className="relative h-full min-h-0 w-full overflow-hidden bg-[#0b1016]">
      <WarehouseCanvas />
      <Hud />
      <BayInspector />
    </div>
  )
}
