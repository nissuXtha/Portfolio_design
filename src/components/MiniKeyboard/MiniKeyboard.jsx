import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import modelUrl from '../../assets/keyboard/mini_keyboard.glb?url'
import KeyboardKey from './KeyboardKey.jsx'
import { KEYS, keyFromObject, findNode } from './keyboardControls.js'
import { handleInput, pressDecorative, subscribeVisual, triggerVisual } from '../../systems/inputController.js'
import { playClick } from '../../systems/sound.js'

const KEYBOARD_ROTATION = [0.42, -0.34, 0.04]
const POINTER_TILT = { x: 0.05, y: 0.06, z: 0.025 }
const BOUNCE_DURATION = 360
const VIEW_DIRECTION = new THREE.Vector3(0, 0, 1)

export default function MiniKeyboard({ active = true, onAction }) {
  const { scene } = useGLTF(modelUrl)
  const keyboardGroup = useRef()
  const spacebarLabelPosition = useRef(new THREE.Vector3())
  const spacebarLabelQuaternion = useRef(new THREE.Quaternion())
  const modelWorldQuaternion = useRef(new THREE.Quaternion())
  const hovered = useRef(null)
  const pointer = useRef(new THREE.Vector2())
  const pressedAt = useRef(-Infinity)
  const activeRef = useRef(active)
  const invalidate = useThree((state) => state.invalidate)
  const viewport = useThree((state) => state.viewport)
  const size = useThree((state) => state.size)

  const keyboardScene = useMemo(() => {
    const model = scene.clone(true)
    const materials = {
      shell: new THREE.MeshStandardMaterial({
        color: '#f6e5bc',
        roughness: 0.72,
        metalness: 0.02,
      }),
      wasd: new THREE.MeshStandardMaterial({
        color: '#3b2618',
        roughness: 0.65,
        metalness: 0.04,
      }),
      secondaryKey: new THREE.MeshStandardMaterial({
        color: '#fff4d6',
        roughness: 0.68,
        metalness: 0.02,
      }),
      spacebar: new THREE.MeshStandardMaterial({
        color: '#f2a918',
        roughness: 0.62,
        metalness: 0.03,
      }),
      hardware: new THREE.MeshStandardMaterial({
        color: '#68451f',
        roughness: 0.72,
        metalness: 0.08,
      }),
      inkLegend: new THREE.MeshStandardMaterial({
        color: '#3b2618',
        roughness: 0.6,
        metalness: 0.04,
      }),
      creamLegend: new THREE.MeshStandardMaterial({
        color: '#f6e5bc',
        roughness: 0.6,
        metalness: 0.04,
      }),
    }

    const requireNode = (name) => {
      const node = findNode(model, name)
      if (!node) throw new Error(`Mini keyboard model is missing "${name}".`)
      return node
    }
    const applyMaterial = (name, material) => {
      requireNode(name).traverse((object) => {
        if (object.isMesh) object.material = material
      })
    }

    applyMaterial('Cube', materials.shell)
    Object.entries(KEYS).forEach(([id, definition]) => {
      const isActiveKey = ['W', 'A', 'S', 'D'].includes(id)
      const keyMaterial = isActiveKey
        ? materials.wasd
        : id === 'SPACE'
          ? materials.spacebar
          : materials.secondaryKey
      applyMaterial(definition.keycap, keyMaterial)
      definition.legends.forEach((name) => {
        applyMaterial(name, isActiveKey ? materials.creamLegend : materials.inkLegend)
      })
    })

    const switchNode = requireNode('Cylinder')
    let switchMeshCount = 0
    switchNode.traverse((object) => {
      if (!object.isMesh) return
      object.material = materials.hardware
      object.castShadow = true
      object.receiveShadow = true
      switchMeshCount += 1
    })
    if (switchMeshCount === 0) {
      throw new Error('Mini keyboard switch has no renderable meshes.')
    }

    model.updateMatrixWorld(true)
    const spacebarLegend = requireNode(KEYS.SPACE.legends[0])
    const labelCanvas = document.createElement('canvas')
    labelCanvas.width = 512
    labelCanvas.height = 128
    const labelContext = labelCanvas.getContext('2d')
    if (!labelContext) throw new Error('Unable to create the mini keyboard spacebar label.')
    labelContext.clearRect(0, 0, labelCanvas.width, labelCanvas.height)
    labelContext.fillStyle = '#3b2618'
    labelContext.font = '700 112px Poppins, sans-serif'
    labelContext.textAlign = 'center'
    labelContext.textBaseline = 'middle'
    labelContext.fillText('Space', labelCanvas.width / 2, labelCanvas.height / 2)

    const labelTexture = new THREE.CanvasTexture(labelCanvas)
    labelTexture.colorSpace = THREE.SRGBColorSpace
    const labelGeometry = new THREE.PlaneGeometry(4, 1)
    labelGeometry.rotateX(-Math.PI / 2)
    const spacebarLabel = new THREE.Mesh(
      labelGeometry,
      new THREE.MeshBasicMaterial({
        map: labelTexture,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        toneMapped: false,
      })
    )
    spacebarLabel.renderOrder = 20
    spacebarLabel.raycast = () => {}
    model.add(spacebarLabel)
    model.userData.spacebarLegend = spacebarLegend
    model.userData.spacebarLabelOrientation = requireNode(KEYS.W.legends[0])
    model.userData.spacebarLabel = spacebarLabel
    spacebarLegend.visible = false

    const switchCenter = switchNode.getWorldPosition(new THREE.Vector3())
    switchCenter.addScaledVector(VIEW_DIRECTION, 0.45)
    const switchRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.22, 0.035, 8, 24),
      materials.spacebar
    )
    switchRing.position.copy(switchCenter)
    switchRing.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), VIEW_DIRECTION)
    switchRing.castShadow = true
    switchRing.receiveShadow = true
    model.add(switchRing)
    applyMaterial('Cylinder.001', materials.hardware)

    ;['BezierCurve.001', 'Cube.007', 'Cube.008', 'Cylinder.002'].forEach((name) => {
      requireNode(name).visible = false
    })
    model.traverse((object) => {
      if (!object.isMesh) return
      object.castShadow = true
      object.receiveShadow = true
    })

    return model
  }, [scene])

  useEffect(() => {
    activeRef.current = active
    if (!active) {
      hovered.current = null
      pointer.current.set(0, 0)
      document.body.style.cursor = ''
    }
  }, [active])

  useEffect(() => () => {
    document.body.style.cursor = ''
  }, [])

  useEffect(() => {
    if (!active) return undefined
    return subscribeVisual((event) => {
      if (!activeRef.current) return
      if (event.source === 'keyboard' && event.phase !== 'down') return
      playClick()
      pressedAt.current = performance.now()
      invalidate()
    })
  }, [active, invalidate])

  useFrame((_, delta) => {
    const group = keyboardGroup.current
    if (!group) return

    const desktop = size.width > 720
    const scale = desktop
      ? 0.19
      : THREE.MathUtils.clamp(viewport.width * 0.013, 0.1, 0.11)
    const positionX = desktop
      ? viewport.width / 2 - scale * 2.5 - 0.56
      : viewport.width / 2 - scale * 2.5 - 0.55
    const positionY = desktop ? -0.78 : -viewport.height * 0.19 - scale * 0.4 + 0.27
    const positionZ = desktop ? 0.85 : 0.75
    const elapsed = performance.now() - pressedAt.current
    const bouncing = elapsed >= 0 && elapsed < BOUNCE_DURATION
    const bounce = bouncing ? Math.sin((elapsed / BOUNCE_DURATION) * Math.PI) * 0.06 : 0
    group.position.set(positionX, positionY + bounce, positionZ)
    group.scale.set(scale, desktop ? scale * 1.2 : scale, scale)

    const targetX = KEYBOARD_ROTATION[0] + pointer.current.y * POINTER_TILT.x
    const targetY = KEYBOARD_ROTATION[1] + pointer.current.x * POINTER_TILT.y
    const targetZ = KEYBOARD_ROTATION[2] - pointer.current.x * POINTER_TILT.z
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetX, 10, delta)
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetY, 10, delta)
    group.rotation.z = THREE.MathUtils.damp(group.rotation.z, targetZ, 10, delta)

    const settling =
      Math.abs(group.rotation.x - targetX) > 0.001 ||
      Math.abs(group.rotation.y - targetY) > 0.001 ||
      Math.abs(group.rotation.z - targetZ) > 0.001

    const spacebarLabel = keyboardScene.userData.spacebarLabel
    const spacebarLegend = keyboardScene.userData.spacebarLegend
    const labelOrientation = keyboardScene.userData.spacebarLabelOrientation
    if (spacebarLabel && spacebarLegend && labelOrientation) {
      group.updateMatrixWorld(true)
      keyboardScene.updateMatrixWorld(true)
      const position = spacebarLegend.getWorldPosition(spacebarLabelPosition.current)
      keyboardScene.worldToLocal(position)
      spacebarLabel.position.copy(position)
      const inverseModelRotation = keyboardScene.getWorldQuaternion(modelWorldQuaternion.current).invert()
      spacebarLabel.quaternion.copy(
        inverseModelRotation.multiply(
          labelOrientation.getWorldQuaternion(spacebarLabelQuaternion.current)
        )
      )
    }

    if (bouncing || settling) invalidate()
  })

  const setHover = (id) => {
    if (hovered.current === id) return
    hovered.current = id
    document.body.style.cursor = id ? 'pointer' : ''
  }

  const onPointerMove = (event) => {
    if (!active) return
    event.stopPropagation()
    pointer.current.set(event.pointer.x, event.pointer.y)
    setHover(keyFromObject(event.object))
    invalidate()
  }

  const onPointerOut = () => {
    pointer.current.set(0, 0)
    setHover(null)
    invalidate()
  }

  const onPointerDown = (event) => {
    if (!active) return
    const id = keyFromObject(event.object)
    if (!id) return
    event.stopPropagation()
    if (KEYS[id].action) {
      if (onAction && onAction(id) !== false) {
        triggerVisual(id, 'pointer')
      } else {
        handleInput(id, 'pointer')
      }
    } else {
      pressDecorative(id, 'pointer')
    }
  }

  return (
    <>
      <group
        ref={keyboardGroup}
        position={[2.35, -1.35, 0.85]}
        rotation={KEYBOARD_ROTATION}
        scale={0.19}
      >
        <primitive
          object={keyboardScene}
          onPointerOver={onPointerMove}
          onPointerMove={onPointerMove}
          onPointerOut={onPointerOut}
          onPointerDown={onPointerDown}
        />
      </group>
      {Object.keys(KEYS).map((id) => (
        <KeyboardKey key={id} id={id} root={keyboardScene} hovered={hovered} active={active} />
      ))}
    </>
  )
}

useGLTF.preload(modelUrl)
