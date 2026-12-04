#!/usr/bin/env bash
# Re-creates src/assets/model/character.glb from the original OBJ + textures.
# Usage: put the OBJ, material.mtl and texture_pbr_*.png in ./source-model/ then:  bash scripts/convert-model.sh
set -euo pipefail
export NODE_OPTIONS=--max-old-space-size=8000
SRC=source-model; OBJ=$(ls $SRC/*.obj | head -1); TMP=$(mktemp -d)

npx -y obj2gltf -i "$OBJ" -o $TMP/full.glb --binary                 # 1. OBJ → GLB (105 MB → 57 MB)
npx -y @gltf-transform/cli weld $TMP/full.glb $TMP/welded.glb        # 2. merge duplicate verts
npx -y @gltf-transform/cli simplify $TMP/welded.glb $TMP/simp.glb --ratio 0.12 --error 0.002  # 3. 1.5M → ~180k tris
# 4. drop the (near-black) metallic map + (near-flat) normal map, fixed roughness  → see fix step in README
node scripts/fix-material.mjs $TMP/simp.glb $TMP/fixed.glb
npx -y @gltf-transform/cli resize $TMP/fixed.glb $TMP/r.glb --width 4096 --height 4096
npx -y @gltf-transform/cli webp   $TMP/r.glb $TMP/w.glb --quality 90  # 5. PNG → WebP
npx -y @gltf-transform/cli meshopt $TMP/w.glb src/assets/model/character.glb --level high
echo "done → src/assets/model/character.glb"
