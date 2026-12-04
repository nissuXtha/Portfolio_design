/**
 * Shared input channels: physical key holds emit down/up visuals, while 3D clicks
 * emit one-shot inputs. Navigation, key animations, and sound subscribe here.
 *
 *   physical keys ─► action + visual subscribers
 *   3D key click ──► handleInput(action, source) ─► action + visual subscribers
 */
export const ACTIONS = ['W', 'A', 'S', 'D', 'SPACE']

const actionListeners = new Set() // navigation etc. — only the 5 real actions
const visualListeners = new Set() // key animation + sound — any key, incl. decorative Q/E

export const subscribe = (fn) => (actionListeners.add(fn), () => actionListeners.delete(fn))
export const subscribeVisual = (fn) => (visualListeners.add(fn), () => visualListeners.delete(fn))

/** Fire a real action (W/A/S/D/SPACE). source: 'keyboard' | 'pointer' */
export function handleInput(action, source = 'pointer') {
  if (!ACTIONS.includes(action)) return
  const evt = { action, source }
  actionListeners.forEach((fn) => fn(evt))
  visualListeners.forEach((fn) => fn(evt))
}

/** Press a key that has no navigation meaning (the Q / E keycaps): animation + sound only. */
export function pressDecorative(id, source = 'pointer') {
  visualListeners.forEach((fn) => fn({ action: id, source, decorative: true }))
}

/** Trigger visual animation + click sound for an action without running global navigation. */
export function triggerVisual(action, source = 'keyboard') {
  if (!ACTIONS.includes(action)) return
  visualListeners.forEach((fn) => fn({ action, source }))
}

const CODE_TO_ACTION = {
  KeyQ: 'Q',
  KeyW: 'W',
  KeyE: 'E',
  KeyA: 'A',
  KeyS: 'S',
  KeyD: 'D',
  ArrowUp: 'W',
  ArrowLeft: 'A',
  ArrowDown: 'S',
  ArrowRight: 'D',
  Space: 'SPACE',
}
const isTyping = (target) =>
  target && (
    target.isContentEditable ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
  )

/** Listen to the real keyboard. Returns a cleanup function. */
export function attachPhysicalKeyboard() {
  const pressed = new Map()
  const releasePressed = () => {
    pressed.forEach((action) => {
      visualListeners.forEach((fn) => fn({ action, source: 'keyboard', phase: 'up' }))
    })
    pressed.clear()
  }

  const onKeyDown = (e) => {
    const action = CODE_TO_ACTION[e.code]
    if (!action) return
    if (e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target)) return

    const isNavigationAction = ACTIONS.includes(action)
    if (isNavigationAction) e.preventDefault()
    if (e.repeat || pressed.has(e.code)) return

    pressed.set(e.code, action)
    if (isNavigationAction) {
      actionListeners.forEach((fn) => fn({ action, source: 'keyboard' }))
    }
    visualListeners.forEach((fn) => fn({ action, source: 'keyboard', phase: 'down' }))
  }

  const onKeyUp = (e) => {
    const action = pressed.get(e.code)
    if (!action) return
    pressed.delete(e.code)
    visualListeners.forEach((fn) => fn({
      action,
      source: 'keyboard',
      phase: 'up',
    }))
  }

  window.addEventListener('keydown', onKeyDown, { passive: false })
  window.addEventListener('keyup', onKeyUp)
  window.addEventListener('blur', releasePressed)
  return () => {
    window.removeEventListener('keydown', onKeyDown)
    window.removeEventListener('keyup', onKeyUp)
    window.removeEventListener('blur', releasePressed)
    releasePressed()
  }
}
