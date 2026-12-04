/**
 * Keyboard click sound.
 *  - Drop a file named  click.mp3 / click.wav / click.ogg  into  src/assets/keyboard/  and it is used automatically.
 *  - Otherwise a very short synthesized "mechanical" tick is generated with Web Audio.
 * Audio only starts after the first user gesture (browser policy) — the first key press/click creates the context.
 */
const fileUrl = `${import.meta.env.BASE_URL}audios/keyboard-click-sound.mp3`

const VOLUME = 0.12
const CLICK_COOLDOWN_MS = 110
let ctx = null
let buffer = null
let muted = false
let lastClickAt = -Infinity

export const setMuted = (m) => { muted = m }

async function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return false
    ctx = new AC()
    if (fileUrl) {
      try {
        const res = await fetch(fileUrl)
        buffer = await ctx.decodeAudioData(await res.arrayBuffer())
      } catch { buffer = null }
    }
  }
  if (ctx.state === 'suspended') ctx.resume()
  return true
}

function synth() {
  const t = ctx.currentTime
  const gain = ctx.createGain()
  gain.connect(ctx.destination)
  gain.gain.setValueAtTime(VOLUME, t)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.07)
  // noise burst
  const len = Math.floor(ctx.sampleRate * 0.05)
  const nb = ctx.createBuffer(1, len, ctx.sampleRate)
  const d = nb.getChannelData(0)
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len)
  const src = ctx.createBufferSource()
  src.buffer = nb
  const hp = ctx.createBiquadFilter(); hp.type = 'bandpass'; hp.frequency.value = 2400; hp.Q.value = 0.8
  src.connect(hp).connect(gain)
  src.start(t)
  // low "thock"
  const osc = ctx.createOscillator()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(190, t)
  osc.frequency.exponentialRampToValueAtTime(90, t + 0.05)
  osc.connect(gain)
  osc.start(t); osc.stop(t + 0.07)
}

export async function playClick() {
  if (muted) return
  const now = performance.now()
  if (now - lastClickAt < CLICK_COOLDOWN_MS) return
  lastClickAt = now
  if (!(await ensure())) return
  if (buffer) {
    const g = ctx.createGain(); g.gain.value = VOLUME * 2
    const s = ctx.createBufferSource(); s.buffer = buffer
    s.connect(g).connect(ctx.destination); s.start()
  } else synth()
}
