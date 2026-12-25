import { ContactShadows } from '@react-three/drei'
import { CameraRig } from './CameraRig'
import { Floor } from './Floor'
import { Racks } from './Racks'
import { Signs } from './Signs'
import { useWarehouse } from '../../store/WarehouseContext'

export function WarehouseScene() {
  const { selectBay } = useWarehouse()

  return (
    <>
      <color attach="background" args={['#0b1016']} />
      <fog attach="fog" args={['#0b1016', 38, 78]} />
      <hemisphereLight args={['#d7e3f0', '#3a3328', 0.55]} />
      <ambientLight intensity={0.28} />
      <directionalLight
        position={[16, 22, 10]}
        intensity={1.35}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={70}
        shadow-camera-left={-28}
        shadow-camera-right={28}
        shadow-camera-top={28}
        shadow-camera-bottom={-28}
      />
      <directionalLight position={[-12, 10, -8]} intensity={0.28} color="#9eb6d4" />
      <Floor />
      <Signs />
      <Racks />
      <ContactShadows position={[0, 0.01, 0]} opacity={0.35} scale={50} blur={2.4} far={12} />
      <CameraRig />
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.005, 0]}
        onClick={() => selectBay(null)}
      >
        <planeGeometry args={[52, 44]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </>
  )
}
