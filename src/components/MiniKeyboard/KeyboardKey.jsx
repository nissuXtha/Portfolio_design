import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { subscribeVisual } from '../../systems/inputController.js'
import { KEYS, PRESS, findNode } from './keyboardControls.js'

const easeOut = (t) => 1 - (1 - t) ** 3
const easeOutBack = (t) => {
  const c1 = 1.70158
  const c3 = c1 + 1
  return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2
}

/** press level 0..1 for time since trigger (down → hold → up) */
function pressLevel(ms) {
  const { down, hold, up } = PRESS
  if (ms < 0) return 0
  if (ms < down) return easeOut(ms / down)
  if (ms < down + hold) return 1
  if (ms < down + hold + up) return 1 - easeOutBack((ms - down - hold) / up)
  return 0
}

/**
 * Headless component: animates one keycap (+ its legend) of the loaded model.
 * Reacts to the shared input system, so physical keys and clicks look identical.
 */
export default function KeyboardKey({ id, root, hovered, active = true }) {
  const def = KEYS[id]
  const invalidate = useThree((state) => state.invalidate)
  const nodes = useRef([])      // [{ node, baseY }]
  const mats = useRef([])
  const start = useRef(-1e9)
  const pressed = useRef(false)
  const hover = useRef(0)
  const activeRef = useRef(active)

  useEffect(() => {
    activeRef.current = active
    if (!active && hovered.current === id) hovered.current = null
  }, [active, hovered, id])

  useEffect(() => {
    const cap = findNode(root, def.keycap)
    const list = [cap, ...def.legends.map((l) => findNode(root, l))].filter(Boolean)
    nodes.current = list.map((node) => ({ node, baseY: node.position.y }))
    // clone materials so hovering one key doesn't light up others that share a material
    const own = []
    cap?.traverse((o) => {
      if (o.isMesh) {
        o.material = Array.isArray(o.material) ? o.material.map((m) => m.clone()) : o.material.clone()
        ;[].concat(o.material).forEach((m) => {
          if (!('emissive' in m)) return
          m.emissive = new THREE.Color('#f2a918')
          m.emissiveIntensity = 0
          own.push(m)
        })
      }
    })
    mats.current = own
    const off = subscribeVisual((e) => {
      if (activeRef.current && e.action === id) {
        if (e.phase === 'down') {
          pressed.current = true
          start.current = performance.now()
        } else if (e.phase === 'up') {
          if (!pressed.current) return
          pressed.current = false
          start.current = performance.now() - PRESS.down - PRESS.hold
        } else {
          pressed.current = false
          start.current = performance.now()
        }
        invalidate()
      }
    })
    return () => {
      off()
      pressed.current = false
      nodes.current.forEach(({ node, baseY }) => (node.position.y = baseY))
    }
  }, [root, id, def, invalidate])

  useFrame((_, dt) => {
    const target = hovered.current === id ? 1 : 0
    hover.current = THREE.MathUtils.damp(hover.current, target, 14, dt)
    const press = pressed.current ? 1 : pressLevel(performance.now() - start.current)
    const dy = hover.current * PRESS.hoverLift - press * PRESS.depth
    nodes.current.forEach(({ node, baseY }) => (node.position.y = baseY + dy))
    mats.current.forEach((m) => (m.emissiveIntensity = Math.max(0, hover.current * 0.3 + press * 0.25)))
    const elapsed = performance.now() - start.current
    if (elapsed < PRESS.down + PRESS.hold + PRESS.up || Math.abs(target - hover.current) > 0.001) {
      invalidate()
    }
  })

  return null
}
