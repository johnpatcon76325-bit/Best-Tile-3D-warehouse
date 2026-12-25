import { useEffect } from 'react'
import { useWarehouse } from '../store/WarehouseContext'

export function Toasts() {
  const { toasts, dismissToast } = useWarehouse()

  useEffect(() => {
    if (toasts.length === 0) return
    const latest = toasts[toasts.length - 1]
    if (!latest) return
    const timer = window.setTimeout(() => dismissToast(latest.id), 3200)
    return () => window.clearTimeout(timer)
  }, [toasts, dismissToast])

  return (
    <div className="pointer-events-none absolute left-1/2 top-16 z-40 flex w-[min(92vw,360px)] -translate-x-1/2 flex-col gap-2">
      {toasts.slice(-3).map((toast) => (
        <div key={toast.id} className="rounded-xl border border-white/10 bg-[#121922]/95 px-3 py-2 text-sm text-white shadow-xl">
          {toast.message}
        </div>
      ))}
    </div>
  )
}
