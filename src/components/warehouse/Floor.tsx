import { useMemo } from 'react'
import { AISLES } from '../../data/layout'
import { makeConcreteTexture, makeFloorLabelTexture } from './textures'

export function Floor() {
  const concrete = useMemo(() => makeConcreteTexture(), [])
  const labels = useMemo(
    () =>
      AISLES.map((aisle) => ({
        ...aisle,
        texture: makeFloorLabelTexture(`Aisle ${aisle.id}`),
      })),
    [],
  )

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, 0]}>
        <planeGeometry args={[52, 44]} />
        <meshStandardMaterial map={concrete} color="#b0b4ba" roughness={0.9} metalness={0.03} />
      </mesh>

      <gridHelper args={[52, 52, '#5c6570', '#4a525c']} position={[0, 0.01, 0]} />

      {AISLES.map((aisle) => (
        <group key={aisle.id}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[aisle.x - 1.05, 0.02, 0.4]}>
            <planeGeometry args={[0.12, 18]} />
            <meshStandardMaterial color="#e0b423" roughness={0.6} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[aisle.x + 1.05, 0.02, 0.4]}>
            <planeGeometry args={[0.12, 18]} />
            <meshStandardMaterial color="#e0b423" roughness={0.6} />
          </mesh>
        </group>
      ))}

      {labels.map((aisle) => (
        <mesh key={`lbl-${aisle.id}`} rotation={[-Math.PI / 2, 0, 0]} position={[aisle.x, 0.03, -8.6]}>
          <planeGeometry args={[3.4, 0.42]} />
          <meshBasicMaterial map={aisle.texture} transparent />
        </mesh>
      ))}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -15.2]}>
        <planeGeometry args={[22, 0.18]} />
        <meshStandardMaterial color="#d4783a" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, -17.4]}>
        <planeGeometry args={[24, 4.2]} />
        <meshStandardMaterial color="#3a414b" roughness={0.85} />
      </mesh>
    </group>
  )
}
