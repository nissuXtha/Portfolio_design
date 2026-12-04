# Nissu Xtha — portfolio hero

React + Vite + React Three Fiber + Drei + GSAP.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Into an existing Vite/React project
```bash
npm i three @react-three/fiber @react-three/drei gsap @fontsource/poppins
```
Copy `src/components`, `src/hooks`, `src/styles/global.css`, `src/assets/model/character.glb`, then render `<Navigation/>` and `<Hero/>` in your App.

## Model
`src/assets/model/character.glb` is already converted (2.2 MB, from your 105 MB OBJ).
To regenerate: put the OBJ/MTL/PNGs in `source-model/` and run `bash scripts/convert-model.sh`.

## Mouse follow — how it works
The OBJ is ONE mesh with no skeleton, so the whole diorama (character + lettering + platform) is rotated by a small damped yaw/pitch/roll in `Character.jsx`. Tune `MAX_YAW`, `MAX_PITCH`, `MAX_ROLL`, `DAMPING` at the top of that file.

## Separate head movement (optional Blender step)
Head-only movement needs the head separated from the body:
1. Import the OBJ; Edit Mode → select head/hair vertices (Select Linked / box select) → `P` → Selection.
2. Do the same for the body and (optionally) the "Nissu Xtha" letters and platform.
3. Origin of the head object at the neck (Shift+C, place cursor at the neck, Object → Set Origin → Origin to 3D Cursor).
4. Export glTF (.glb), run steps 3–5 of `convert-model.sh`, then in `Character.jsx` find the node with `scene.getObjectByName('Head')` and rotate that instead of the whole group.
Note: the texture atlas is shared so the split does not affect materials. The hoodie collar is fused to the neck, so expect a slight seam; a true rig (Armature + weight paint on a Neck/Head bone) avoids it.

---

## Mini 3D keyboard (navigation controller)

Model: `src/assets/keyboard/mini_keyboard.glb` (your file, unmodified; no conversion needed).
Its keycaps and legends are already separate nodes, so no Blender work is required.

| Key | Node | Action |
|---|---|---|
| W | `Cube.003` (+ `Text.006`) | up (or scroll up if there is no row above) |
| A | `Cube.002` (+ `Text.008`) | left |
| S | `Cube.010` (+ `Text.007`) | down (or scroll down) |
| D | `Cube.001` (+ `Text.009`) | right |
| SPACE | `Cube.012` (+ `Cube.006`) | open the selected item |
| Q, E | `Cube.005`, `Cube.004` | decorative (press animation + click sound only) |

```
src/
├── config/navigation.js          ← NAV_ITEMS + NAV_GRID: add Skills/Resume/Socials here
├── systems/
│   ├── inputController.js        ← the ONE input system (physical keys + 3D clicks → handleInput)
│   ├── navigationController.js   ← W/A/S/D/SPACE → navigation (the only place that knows the mapping)
│   ├── navigationStore.js        ← selected / active state, moveSelection, openSelected
│   └── sound.js                  ← click sound (synth; drop click.mp3/wav/ogg in assets/keyboard/ to override)
└── components/MiniKeyboard/
    ├── MiniKeyboard.jsx          ← canvas, camera, lights, raycasting (hover/click), float
    ├── KeyboardKey.jsx           ← per-key press/hover animation
    └── keyboardControls.js       ← key → node map, timings (PRESS.down/hold/up, depth)
```

Adding a section later: add `{ id, label }` to `NAV_ITEMS`, put the id in `NAV_GRID`, and add a `<section id="…">`.
A new row in `NAV_GRID` makes W/S move between rows.
