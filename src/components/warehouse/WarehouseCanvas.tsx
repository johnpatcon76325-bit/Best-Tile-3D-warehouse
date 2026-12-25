import { Canvas } from '@react-three/fiber'
import { WarehouseScene } from './WarehouseScene'

export function WarehouseCanvas() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [21, 15.5, 21], fov: 42, near: 0.1, far: 160 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.setClearColor('#0b1016')
      }}
      style={{ touchAction: 'none' }}
    >
      <WarehouseScene />
    </Canvas>
  )
}
