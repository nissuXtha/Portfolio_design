import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import modelUrl from '../assets/model/character.glb?url'
import useMouseTarget from '../hooks/useMouseTarget.js'

/* ── Tunables ─────────────────────────────────────────────────────────── */
const MAX_YAW = 0.2          // rad (~11°) left/right at screen edge
const MAX_PITCH = 0.09       // rad (~5°)  up/down at screen edge
const MAX_ROLL = 0.025       // rad, tiny lean into the turn
const DAMPING = 4.5          // higher = snappier, lower = floatier
const EMISSIVE = 0.5         // share of the texture that is "unlit" (keeps colours true to the art)
/* ─────────────────────────────────────────────────────────────────────── */

/** Where the model sits in the viewport, per breakpoint (fractions of the canvas). */
function layoutFor(aspect) {
  if (aspect < 0.7)  return { w: 1.0,  h: 0.55, cy: 0.56 } // phone portrait
  if (aspect < 1.1)  return { w: 0.97, h: 0.6,  cy: 0.55 } // tablet portrait / squarish
  if (aspect < 1.5)  return { w: 0.92, h: 0.84, cy: 0.54 } // small laptop / tablet landscape
  return { w: 0.72, h: 0.62, cy: 0.5 }                  // desktop, leaving room for the intro below
}

export default function Character() {
  const { scene } = useGLTF(modelUrl)
  const invalidate = useThree((s) => s.invalidate)
  const viewport = useThree((s) => s.viewport)
  const size = useThree((s) => s.size)

  const anchor = useRef()   // position + scale (responsive layout)
  const rotator = useRef()  // mouse-follow rotation (damped)
  const intro = useRef({ t: 0 })

  const reduceMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  )

  // Bounding box of the supplied model → used to centre + fit it.
  const { center, dims } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene)
    return { center: box.getCenter(new THREE.Vector3()), dims: box.getSize(new THREE.Vector3()) }
  }, [scene])

  // Material: keep the artist's texture, add light for depth.
  useLayoutEffect(() => {
    scene.traverse((o) => {
      if (!o.isMesh) return
      o.castShadow = true
      o.receiveShadow = true
      const m = o.material
      if (m.map) {
        m.map.anisotropy = 8
        m.emissive = new THREE.Color('#ffffff')
        m.emissiveMap = m.map
        m.emissiveIntensity = EMISSIVE
      }
      m.metalness = 0
      m.roughness = 0.62
      m.needsUpdate = true
    })
  }, [scene])

  // Mouse → target rotation (ref, no re-renders). Wakes the demand-driven render loop.
  const mouse = useMouseTarget(invalidate)

  // Intro animation (GSAP drives a 0→1 value, the frame loop applies it).
  useEffect(() => {
    const tween = gsap.to(intro.current, {
      t: 1, duration: 1.4, ease: 'back.out(1.4)', delay: 0.15, onUpdate: invalidate,
    })
    return () => tween.kill()
  }, [invalidate])

  // Responsive fit (runs on resize).
  const fit = useMemo(() => {
    const aspect = size.width / size.height
    const L = layoutFor(aspect)
    const scale = Math.min((viewport.width * L.w) / dims.x, (viewport.height * L.h) / dims.y)
    return { scale, y: viewport.height * (0.5 - L.cy) }
  }, [size.width, size.height, viewport.width, viewport.height, dims])

  useFrame((_, dt) => {
    const a = anchor.current
    const r = rotator.current
    if (!a || !r) return

    // layout + intro
    const k = intro.current.t
    const s = fit.scale * (0.86 + 0.14 * k)
    a.scale.setScalar(s)
    a.position.set(0, fit.y - (1 - k) * 0.6, 0)
    a.visible = k > 0.001

    // damped mouse follow
    const amp = reduceMotion ? 0 : 1
    const tx = mouse.current.x
    const ty = mouse.current.y
    const goalYaw = tx * MAX_YAW * amp
    const goalPitch = ty * MAX_PITCH * amp
    const goalRoll = -tx * MAX_ROLL * amp

    r.rotation.y = THREE.MathUtils.damp(r.rotation.y, goalYaw, DAMPING, dt)
    r.rotation.x = THREE.MathUtils.damp(r.rotation.x, goalPitch, DAMPING, dt)
    r.rotation.z = THREE.MathUtils.damp(r.rotation.z, goalRoll, DAMPING, dt)

    // keep rendering only while something is still moving
    const moving =
      k < 1 ||
      Math.abs(r.rotation.y - goalYaw) > 0.0004 ||
      Math.abs(r.rotation.x - goalPitch) > 0.0004 ||
      Math.abs(r.rotation.z - goalRoll) > 0.0004
    if (moving) invalidate()
  })

  return (
    <group ref={anchor}>
      <group ref={rotator}>
        {/* The OBJ already faces +Z (toward the camera). */}
        <group>
          <primitive object={scene} position={[-center.x, -center.y, -center.z]} />
        </group>
      </group>
    </group>
  )
}

useGLTF.preload(modelUrl)
