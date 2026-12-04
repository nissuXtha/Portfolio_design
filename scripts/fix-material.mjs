// npm i -D @gltf-transform/core   (only needed if you re-run the conversion)
import { NodeIO } from '@gltf-transform/core'
const [, , input, output] = process.argv
const io = new NodeIO()
const doc = await io.read(input)
for (const m of doc.getRoot().listMaterials()) {
  m.setMetallicFactor(0).setRoughnessFactor(0.62).setMetallicRoughnessTexture(null)
  const n = m.getNormalTexture(); m.setNormalTexture(null); n?.dispose()
}
await io.write(output, doc)
