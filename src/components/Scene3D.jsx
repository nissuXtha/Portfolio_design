import { Suspense, useEffect, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import Character from './Character.jsx'
import MiniKeyboard from './MiniKeyboard/MiniKeyboard.jsx'

const COMPACT_VIEWPORT_QUERY =
  '(max-width: 768px), (max-width: 1180px) and (orientation: portrait)'

function CharacterDiorama() {
  const { size } = useThree()
  const isCompactViewport = window.matchMedia(COMPACT_VIEWPORT_QUERY).matches
  const narrowDesktop = !isCompactViewport && size.width >= 720 && size.width < 1200
  const shiftLeft = size.width >= 1200 ? -0.35 : narrowDesktop ? -0.75 : 0

  return (
    <group position={[shiftLeft, 0, 0]} scale={narrowDesktop ? [1.045, 1, 1] : 1}>
      <Character />
    </group>
  )
}

function DesktopMiniKeyboard() {
  const [isDesktop, setIsDesktop] = useState(() =>
    !window.matchMedia(COMPACT_VIEWPORT_QUERY).matches
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia(COMPACT_VIEWPORT_QUERY)
    const updateIsDesktop = (event) => setIsDesktop(!event.matches)
    mediaQuery.addEventListener('change', updateIsDesktop)
    return () => mediaQuery.removeEventListener('change', updateIsDesktop)
  }, [])

  return isDesktop ? <MiniKeyboard /> : null
}

export default function Scene3D() {
  return (
    <Canvas
      className="scene3d"
      shadows="percentage"
      frameloop="demand"                       // render only when something changes
      dpr={[1, 2]}
      camera={{ position: [0, 0, 24], fov: 8, near: 1, far: 60 }}
      gl={{ alpha: true, antialias: true, toneMapping: THREE.NoToneMapping, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[-3, 5, 6]} intensity={1.1} castShadow />
      <directionalLight position={[4, 2, 3]} intensity={0.35} color="#fff1c2" />
      <Suspense fallback={null}>
        <CharacterDiorama />
        <DesktopMiniKeyboard />
      </Suspense>
    </Canvas>
  )
}
