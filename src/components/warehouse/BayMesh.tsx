import { useRef } from 'react'
import type { ThreeEvent } from '@react-three/fiber'
import { colorForLens, matchesSearch, STATUS_HEX } from '../../lib/status'
import { useWarehouse } from '../../store/WarehouseContext'
import type { Bay } from '../../types'

interface BayMeshProps {
  bay: Bay
  position: [number, number, number]
}

export function BayMesh({ bay, position }: BayMeshProps) {
  const pointer = useRef({ x: 0, y: 0, dragged: false })
  const {
    lens,
    colorFilter,
    search,
    selectedBayId,
    hoveredBayId,
    selectBay,
    hoverBay,
  } = useWarehouse()

  const status = colorForLens(bay, lens)
  const hex = STATUS_HEX[status]
  const searchActive = search.trim().length > 0
  const searchHit = matchesSearch(bay, search)
  const colorHit = !colorFilter || colorFilter === status
  const dimmed = Boolean((searchActive && !searchHit) || (colorFilter && !colorHit))
  const spotlight = Boolean((searchActive && searchHit) || (colorFilter && colorHit))
  const selected = selectedBayId === bay.id
  const hovered = hoveredBayId === bay.id
  const fill = Math.max(0.18, Math.min(1, bay.sqftOnHand / Math.max(bay.sqftPerCarton * 28, 1)))
  const stackHeight = 0.28 + fill * 0.62

  const onPointerDown = (event: ThreeEvent<PointerEvent>) => {
    pointer.current = { x: event.clientX, y: event.clientY, dragged: false }
  }

  const onPointerMove = (event: ThreeEvent<PointerEvent>) => {
    const dx = event.clientX - pointer.current.x
    const dy = event.clientY - pointer.current.y
    if (Math.hypot(dx, dy) > 6) pointer.current.dragged = true
  }

  const onClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    if (pointer.current.dragged) return
    selectBay(bay.id)
  }

  return (
    <group position={position} scale={dimmed ? 0.92 : 1}>
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.72, 0.12, 0.98]} />
        <meshStandardMaterial color={dimmed ? '#3a3328' : '#8a6232'} roughness={0.8} />
      </mesh>
      <mesh
        position={[0, 0.12 + stackHeight / 2, 0]}
        castShadow
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onClick={onClick}
        onPointerOver={(event) => {
          event.stopPropagation()
          hoverBay(bay.id)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          hoverBay(null)
          document.body.style.cursor = 'auto'
        }}
      >
        <boxGeometry args={[1.52, stackHeight, 0.84]} />
        <meshStandardMaterial
          color={dimmed ? '#2a313a' : bay.color}
          roughness={0.55}
          metalness={0.08}
          emissive={selected || hovered || spotlight ? hex : '#000000'}
          emissiveIntensity={dimmed ? 0 : selected ? 0.34 : hovered || spotlight ? 0.2 : 0}
        />
      </mesh>
      <mesh position={[0, 0.14 + stackHeight, 0]}>
        <boxGeometry args={[1.58, 0.07, 0.9]} />
        <meshStandardMaterial
          color={dimmed ? '#3a4450' : hex}
          emissive={dimmed ? '#000000' : hex}
          emissiveIntensity={dimmed ? 0 : selected || spotlight ? 0.9 : 0.45}
        />
      </mesh>
      {selected || spotlight ? (
        <mesh position={[0, 0.55, 0]}>
          <boxGeometry args={[1.86, 1.2, 1.12]} />
          <meshBasicMaterial color={selected ? hex : '#f3f6fa'} wireframe transparent opacity={selected ? 0.9 : 0.45} />
        </mesh>
      ) : null}
    </group>
  )
}
