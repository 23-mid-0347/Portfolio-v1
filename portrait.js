import shades from './assets/portrait.txt?raw'

export const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const glyphs = ' .:;+^*=ox%#@'
const canvas = document.querySelector('#portrait')
const context = canvas.getContext('2d')
const pixels = []
// Cache the finished portrait. Pointer movement only redraws nearby characters.
const still = document.createElement('canvas')
still.width = still.height = canvas.width
const base = still.getContext('2d')
context.font = base.font = '10px monospace'
const rows = shades.trimEnd().split('\n')
for (let y = 0; y < rows.length; y += 2) {
  for (let x = 0; x < rows[y].length; x += 1.5) {
    const strength = (rows[y].charCodeAt(Math.floor(x)) - 33) / 89
    if (!strength) continue
    const value = Math.min(1, strength * 1.1)
    const px = x * 4,
      py = y * 4 + 100
    const shade = Math.max(1, Math.floor(value * (glyphs.length - 1) + Math.random() * 0.92))
    const color =
      'rgba(' +
      Math.floor(38 + 147 * value) +
      ',245,205,' +
      Math.min(1, 0.26 + value) * Math.min(1, (740 - py) / 105) +
      ')'
    const pixel = { px, py, color, symbol: glyphs[shade] }
    pixels.push(pixel)
    base.fillStyle = color
    base.fillText(pixel.symbol, px, py)
  }
}

function restore() {
  context.clearRect(0, 0, 840, 840)
  context.drawImage(still, 0, 0)
}
let frame
function reveal(start) {
  const tick = (now) => {
    const progress = Math.min(1, (now - start) / 850)
    if (progress >= 1 || reduced.matches) return restore()
    context.clearRect(0, 0, 840, 840)
    for (const { px, py, color, symbol } of pixels) {
      const decoded = progress * 1.55 - py / 1550
      if (decoded < -0.2) continue
      context.fillStyle = color
      context.fillText(decoded > 0.35 ? symbol : glyphs[1 + Math.floor(Math.random() * 6)], px, py)
    }
    frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
}
if (reduced.matches) restore()
else reveal(performance.now())

let cx,
  cy,
  power = 0
function ripple() {
  restore()
  const r = 90
  context.save()
  context.beginPath()
  context.arc(cx, cy, r, 0, Math.PI * 2)
  context.clip()
  context.clearRect(cx - r, cy - r, r * 2, r * 2)
  for (const { px, py, color, symbol } of pixels) {
    const dx = px - cx,
      dy = py - cy
    if (Math.abs(dx) > r + 10 || Math.abs(dy) > r + 10) continue
    const distance = Math.hypot(dx, dy)
    const shift = (power * Math.max(0, 1 - distance / r) ** 2 * 48) / (distance + 1)
    context.fillStyle = color
    context.fillText(symbol, px + shift * dx, py + shift * dy)
  }
  context.restore()
  power *= 0.91
  if (power > 0.02) frame = requestAnimationFrame(ripple)
  else restore()
}
canvas.addEventListener('pointermove', (event) => {
  if (reduced.matches) return
  const bounds = canvas.getBoundingClientRect()
  cx = ((event.clientX - bounds.left) * 840) / bounds.width
  cy = ((event.clientY - bounds.top) * 840) / bounds.height
  power = 1
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(ripple)
})
