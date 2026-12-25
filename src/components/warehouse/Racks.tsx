import { AISLES, BAY_PITCH_Z, BAY_START_Z, BAYS_PER_SIDE, LEVEL_HEIGHT, LEVELS, RACK_HEIGHT, RACK_OFFSET, bayZ } from '../../data/layout'
import { useWarehouse } from '../../store/WarehouseContext'
import type { Bay } from '../../types'
import { BayMesh } from './BayMesh'

function Steel({ position, args }: { position: [number, number, number]; args: [number, number, number] }) {
  return (
    <mesh position={position} castShadow>
      <boxGeometry args={args} />
      <meshStandardMaterial color="#4a5564" metalness={0.55} roughness={0.38} />
    </mesh>
  )
}

function RackFrame({ x, z0, z1 }: { x: number; z0: number; z1: number }) {
  const depth = z1 - z0 + 1.3
  const mid = (z0 + z1) / 2
  const uprights: number[] = []
  for (let i = 0; i <= BAYS_PER_SIDE; i += 1) {
    uprights.push(BAY_START_Z - 1.05 + i * BAY_PITCH_Z)
  }

  return (
    <group>
      {uprights.map((z) => (
        <group key={z}>
          <Steel position={[x - 0.52, RACK_HEIGHT / 2, z]} args={[0.08, RACK_HEIGHT, 0.08]} />
          <Steel position={[x + 0.52, RACK_HEIGHT / 2, z]} args={[0.08, RACK_HEIGHT, 0.08]} />
        </group>
      ))}
      {Array.from({ length: LEVELS }, (_, i) => i + 1).map((level) => (
        <group key={level}>
          <Steel position={[x - 0.52, level * LEVEL_HEIGHT - 0.08, mid]} args={[0.07, 0.08, depth]} />
          <Steel position={[x + 0.52, level * LEVEL_HEIGHT - 0.08, mid]} args={[0.07, 0.08, depth]} />
        </group>
      ))}
    </group>
  )
}

function bayPosition(bay: Bay): [number, number, number] {
  if (bay.aisle === 'WC') {
    const x = -8.4 + (bay.bayIndex - 1) * 2.4
    return [x, 0, -16.6]
  }
  if (bay.aisle === 'RM') {
    const x = -8.2 + (bay.bayIndex - 1) * 2.35
    return [x, (bay.level - 1) * LEVEL_HEIGHT + 0.18, 13.4]
  }
  const aisle = AISLES.find((item) => item.id === bay.aisle)
  const x = (aisle?.x ?? 0) + (bay.side === 'L' ? -RACK_OFFSET : RACK_OFFSET)
  const z = bayZ(bay.bayIndex - 1)
  const y = (bay.level - 1) * LEVEL_HEIGHT + 0.18
  return [x, y, z]
}

export function Racks() {
  const { visibleBays } = useWarehouse()

  return (
    <group>
      {AISLES.map((aisle) => (
        <group key={aisle.id}>
          <RackFrame x={aisle.x - RACK_OFFSET} z0={bayZ(0)} z1={bayZ(BAYS_PER_SIDE - 1)} />
          <RackFrame x={aisle.x + RACK_OFFSET} z0={bayZ(0)} z1={bayZ(BAYS_PER_SIDE - 1)} />
        </group>
      ))}

      <RackFrame x={0} z0={13.4} z1={13.4} />
      {Array.from({ length: 8 }, (_, i) => (
        <group key={`rm-up-${i}`}>
          <Steel position={[-8.9 + i * 2.35, 1.7, 13.4]} args={[0.08, 3.3, 0.08]} />
        </group>
      ))}

      {visibleBays.map((bay) => (
        <BayMesh key={bay.id} bay={bay} position={bayPosition(bay)} />
      ))}
    </group>
  )
}
