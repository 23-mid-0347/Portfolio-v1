// Sample only inside the portrait silhouette. The original photo stays outside the site.
import jpeg from 'jpeg-js'
import { readFileSync, writeFileSync } from 'node:fs'
const { data, width } = jpeg.decode(readFileSync(process.argv[2] ?? '../content/Shyam_Pic.jpeg'))
const shape = [
  [80, 965],
  [153, 858],
  [195, 821],
  [355, 748],
  [340, 715],
  [324, 671],
  [310, 648],
  [306, 616],
  [268, 589],
  [249, 542],
  [220, 531],
  [242, 510],
  [241, 492],
  [274, 465],
  [295, 423],
  [315, 400],
  [317, 419],
  [366, 397],
  [416, 374],
  [470, 368],
  [531, 388],
  [560, 440],
  [593, 466],
  [590, 501],
  [602, 546],
  [607, 591],
  [584, 628],
  [551, 650],
  [588, 740],
  [765, 807],
  [852, 911],
  [870, 966],
]
function inside(x, y) {
  let hit = false
  shape.forEach(([a, b], i) => {
    const [c, d] = shape[(i + 1) % shape.length]
    if (b > y != d > y && x < a + ((y - b) * (c - a)) / (d - b)) hit = !hit
  })
  return hit
}
let output = ''
for (let y = 330; y < 970; y += 4) {
  for (let x = 890; x > 50; x -= 4) {
    let t = 0
    if (inside(x, y)) {
      for (let dy = -2; dy < 2; dy++)
        for (let dx = -2; dx < 2; dx++) {
          const i = ((y + dy) * width + x + dx) * 4
          t += (data[i] * 0.3 + data[i + 1] * 0.6 + data[i + 2] * 0.1) / 16
        }
      if (y > 871 && x < 518) t = 15
      t = Math.min(1, 0.14 + Math.pow(t / 242, 0.83)) * Math.min(1, (966 - y) / 135)
    }
    output += String.fromCharCode(33 + Math.floor(89 * t))
  }
  output += '\n'
}
writeFileSync('assets/portrait.txt', output)
