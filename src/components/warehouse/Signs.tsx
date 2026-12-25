import { useMemo } from 'react'
import { AISLES } from '../../data/layout'
import { makeSignTexture } from './textures'

function Sign({
  position,
  rotation,
  kicker,
  title,
  accent,
}: {
  position: [number, number, number]
  rotation?: [number, number, number]
  kicker: string
  title: string
  accent?: string
}) {
  const texture = useMemo(() => makeSignTexture(kicker, title, accent), [kicker, title, accent])
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[3.6, 0.9]} />
      <meshBasicMaterial map={texture} />
    </mesh>
  )
}

export function Signs() {
  return (
    <group>
      {AISLES.map((aisle) => (
        <group key={aisle.id}>
          <Sign
            position={[aisle.x, 5.15, -8.9]}
            kicker={`Aisle ${aisle.id}`}
            title={aisle.name}
          />
          <Sign
            position={[aisle.x, 5.15, 8.8]}
            rotation={[0, Math.PI, 0]}
            kicker={`Aisle ${aisle.id}`}
            title={aisle.name}
          />
        </group>
      ))}
      <Sign position={[0, 3.4, -18.6]} kicker="Dock 1" title="Will-Call Staging" accent="#e0b423" />
      <Sign position={[0, 3.6, 15.2]} rotation={[0, Math.PI, 0]} kicker="Back Wall" title="Remnant Rack" accent="#e24b4b" />

      <mesh position={[0, 2.4, -19.4]} receiveShadow>
        <boxGeometry args={[26, 4.8, 0.3]} />
        <meshStandardMaterial color="#1a222c" />
      </mesh>
      <mesh position={[0, 2.4, 16.6]}>
        <boxGeometry args={[26, 4.8, 0.3]} />
        <meshStandardMaterial color="#1a222c" />
      </mesh>
      <mesh position={[-18.4, 2.4, -1.4]}>
        <boxGeometry args={[0.3, 4.8, 36]} />
        <meshStandardMaterial color="#171e27" />
      </mesh>
      <mesh position={[18.4, 2.4, -1.4]}>
        <boxGeometry args={[0.3, 4.8, 36]} />
        <meshStandardMaterial color="#171e27" />
      </mesh>
    </group>
  )
}
