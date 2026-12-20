import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas'
import { readFileSync, writeFileSync } from 'node:fs'

GlobalFonts.registerFromPath(
  'node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2',
  'Outfit',
)
const canvas = createCanvas(1200, 630)
const ctx = canvas.getContext('2d')
ctx.fillStyle = '#0d1012'
ctx.fillRect(0, 0, 1200, 630)
const rows = readFileSync('assets/portrait.txt', 'utf8').trimEnd().split('\n')
const glyphs = ' .:;+^*=ox%#@'
ctx.font = '10px Menlo, monospace'
for (let y = 0; y < rows.length; y += 2) {
  for (let x = 0; x < rows[y].length; x += 2) {
    const v = Math.min(1, (rows[y].charCodeAt(x) - 33) / 80)
    if (!v) continue
    const opacity = Math.min(1, v + 0.32) * Math.min(1, (160 - y) / 32)
    ctx.fillStyle = 'rgba(' + Math.floor(40 + 164 * v) + ',245,205,' + opacity + ')'
    ctx.fillText(glyphs[Math.max(1, Math.round(v * 12))], 8 + x * 2.62, 108 + y * 2.62)
  }
}
ctx.drawImage(await loadImage('public/mark.svg'), 577, 177, 46, 46)
ctx.font = '500 84px Outfit'
ctx.letterSpacing = '-3px'
let left = 577
for (const [text, color] of [
  ['hi, ', '#e5e9ed'],
  ['shyam', '#6de8c5'],
  [' here.', '#e5e9ed'],
]) {
  ctx.fillStyle = color
  ctx.fillText(text, left, 335)
  left += ctx.measureText(text).width
}
ctx.fillStyle = '#6de8c5'
ctx.fillRect(left + 10, 275, 4, 65)
ctx.fillStyle = '#b8c1cb'
ctx.font = '400 34px Outfit'
ctx.letterSpacing = '0px'
ctx.fillText('AI/ML & Software Engineering', 580, 407)
writeFileSync('public/share.png', canvas.toBuffer('image/png'))
