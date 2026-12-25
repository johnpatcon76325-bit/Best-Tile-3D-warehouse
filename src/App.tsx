import { AppHeader } from './components/AppHeader'
import { DyeLotRemnants } from './components/dyelot/DyeLotRemnants'
import { BranchPulse } from './components/pulse/BranchPulse'
import { RegionalTransfers } from './components/transfers/RegionalTransfers'
import { Toasts } from './components/Toasts'
import { WarehouseView } from './components/warehouse/WarehouseView'
import { WarehouseProvider, useWarehouse } from './store/WarehouseContext'

function Shell() {
  const { tab } = useWarehouse()

  return (
    <div className="relative flex h-full flex-col bg-ink text-white">
      <AppHeader />
      <main className="relative min-h-0 flex-1">
        {tab === 'warehouse' ? <WarehouseView /> : null}
        {tab === 'transfers' ? <RegionalTransfers /> : null}
        {tab === 'dyelot' ? <DyeLotRemnants /> : null}
        {tab === 'pulse' ? <BranchPulse /> : null}
      </main>
      <Toasts />
    </div>
  )
}

export default function App() {
  return (
    <WarehouseProvider>
      <Shell />
    </WarehouseProvider>
  )
}
