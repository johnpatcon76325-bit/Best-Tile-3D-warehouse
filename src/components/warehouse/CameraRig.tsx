import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Vector3 } from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { useWarehouse } from '../../store/WarehouseContext'
import type { CameraPreset } from '../../types'

const PRESETS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  iso: { pos: [21, 15.5, 21], target: [0, 1.6, -1] },
  top: { pos: [0.01, 34, 0.02], target: [0, 0, -1] },
  aisle: { pos: [-12, 3.6, -15.5], target: [-12, 2.1, 2] },
  dock: { pos: [7.5, 6.2, -8.5], target: [0, 1.1, -16.6] },
  reset: { pos: [21, 15.5, 21], target: [0, 1.6, -1] },
}

export function CameraRig() {
  const controls = useRef<OrbitControlsImpl>(null)
  const { camera } = useThree()
  const { cameraPreset, cameraNonce, autoRotate } = useWarehouse()
  const animating = useRef(false)
  const goalPos = useRef(new Vector3())
  const goalTarget = useRef(new Vector3())

  useEffect(() => {
    const preset = PRESETS[cameraPreset]
    goalPos.current.set(...preset.pos)
    goalTarget.current.set(...preset.target)
    animating.current = true
  }, [cameraPreset, cameraNonce])

  useFrame((_, delta) => {
    const ctrl = controls.current
    if (!ctrl) return
    if (animating.current) {
      const t = 1 - Math.exp(-delta * 4.2)
      camera.position.lerp(goalPos.current, t)
      ctrl.target.lerp(goalTarget.current, t)
      if (camera.position.distanceTo(goalPos.current) < 0.05 && ctrl.target.distanceTo(goalTarget.current) < 0.05) {
        camera.position.copy(goalPos.current)
        ctrl.target.copy(goalTarget.current)
        animating.current = false
      }
    }
    ctrl.autoRotate = autoRotate
    ctrl.update()
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={4}
      maxDistance={52}
      maxPolarAngle={Math.PI / 2.05}
      autoRotateSpeed={0.7}
      onStart={() => {
        animating.current = false
      }}
    />
  )
}
