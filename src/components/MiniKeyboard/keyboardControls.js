/**
 * Maps logical keys → nodes inside mini_keyboard.glb (names as exported from Blender/Sketchfab).
 *   keycap : the moving keycap node
 *   legends: the separate text nodes sitting on top of the cap (they move with it)
 *   action : true → fires navigation; false → decorative (animates + clicks only)
 *
 * Layout seen from above:
 *     Q  W  E
 *     A  S  D
 *     [SPACE]
 */
export const KEYS = {
  W:     { keycap: 'Cube.003', legends: ['Text.006'],              action: true },
  A:     { keycap: 'Cube.002', legends: ['Text.008'],              action: true },
  S:     { keycap: 'Cube.010', legends: ['Text.007'],              action: true },
  D:     { keycap: 'Cube.001', legends: ['Text.009'],              action: true },
  SPACE: { keycap: 'Cube.012', legends: ['Cube.006'],              action: true },
  Q:     { keycap: 'Cube.005', legends: ['Text.010'],              action: false },
  E:     { keycap: 'Cube.004', legends: ['Text.011'],              action: false },
}

// three.js strips "." and keeps Blender's trailing "_<n>" → compare on a normalised name.
export const normalise = (name = '') => name.replace(/[.]/g, '').replace(/_\d+$/, '')

export function findNode(root, name) {
  const want = normalise(name)
  let found = null
  root.traverse((o) => { if (!found && normalise(o.name) === want) found = o })
  return found
}

/** Walk up from any intersected mesh to the key it belongs to (or null). */
export function keyFromObject(obj) {
  for (let o = obj; o; o = o.parent) {
    const n = normalise(o.name)
    for (const [id, def] of Object.entries(KEYS)) {
      if (normalise(def.keycap) === n || def.legends.some((l) => normalise(l) === n)) return id
    }
  }
  return null
}

// Animation timings (ms) and travel (model units; a keycap is ≈0.7 tall)
export const PRESS = { down: 60, hold: 50, up: 160, depth: 0.08, hoverLift: 0.04 }
