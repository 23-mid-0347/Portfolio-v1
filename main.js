import { reduced } from './portrait.js'

const find = (selector) => document.querySelector(selector)
const menu = find('#menu')
const nav = find('nav')
function toggleNav(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
}
menu.onclick = () => toggleNav(!nav.classList.contains('open'))
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target)) toggleNav(false)
})
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleNav(false)
    menu.focus()
  }
})
const sections = [...nav.children].map((link) => [link, find(link.hash)])
function currentSection() {
  for (const [link, section] of sections) {
    const { top, bottom } = section.getBoundingClientRect()
    if (top < innerHeight * 0.38 && bottom > 90) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
document.addEventListener('scroll', currentSection, { passive: true })
currentSection()

const tabs = [...document.querySelectorAll('[role=tab]')]
tabs.forEach((tab, index) => {
  tab.onclick = () => {
    for (const item of tabs) {
      const active = item === tab
      item.tabIndex = active ? 0 : -1
      item.setAttribute('aria-selected', active)
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active
    }
  }
  tab.onkeydown = (e) => {
    const keys = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }
    if (!Object.hasOwn(keys, e.key)) return
    e.preventDefault()
    const next = tabs[(keys[e.key] + tabs.length) % tabs.length]
    next.focus()
    next.click()
  }
})

const desk = find('.desk')
const photo = find('#photo')
const caption = find('#detail')
function showDesk() {
  if (reduced.matches || !photo.naturalWidth) return
  const ctx = find('#decode').getContext('2d')
  ctx.drawImage(photo, 0, 0, 160, 75)
  const { data } = ctx.getImageData(0, 0, 160, 75)
  ctx.clearRect(0, 0, 1600, 900)
  ctx.font = '15px monospace'
  ctx.fillStyle = '#78ebca'
  for (let i = 0; i < data.length; i += 4) {
    const brightness = Math.sqrt((data[i] + data[i + 1] + data[i + 2]) / 765)
    ctx.globalAlpha = 0.3 + brightness * 0.7
    ctx.fillText(
      ' .:-=+*%#@'[Math.round(brightness * 9)],
      ((i / 4) % 160) * 10,
      12 * Math.ceil((i + 4) / 640),
    )
  }
  desk.classList.add('decoding')
  setTimeout(() => desk.classList.remove('decoding'), 600)
}
const observer = new IntersectionObserver(
  (entries) => {
    if (!entries[0].isIntersecting) return
    observer.disconnect()
    if (photo.complete) showDesk()
    else photo.addEventListener('load', showDesk, { once: true })
  },
  { threshold: 0.24 },
)
observer.observe(desk)
find('#switch').onclick = () => {
  const color = desk.classList.toggle('color')
  photo.onload = showDesk
  photo.src = color ? '/desk-color.jpg' : '/desk.jpg'
  find('.car').hidden = !color
  caption.textContent = color
    ? 'You spotted the car, right?'
    : 'Try the monitor on a race weekend. Or any day, really.'
}
find('.cube').onclick = () => (caption.textContent = 'A 3×3 cube. Sometimes a bug needs a screen break.')
find('.laptop').onclick = () =>
  (caption.textContent = 'My dev tools include VS Code, Python, Git and Jupyter.')

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.onclick = (event) => {
    if (event.target !== dialog) return
    const { top, left, bottom, right } = dialog.getBoundingClientRect()
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom)
      dialog.close()
  }
}
const pit = find('#pit')
find('.monitor').onclick = find('.car').onclick = () => pit.showModal()
const radio = [
  ['Driver', 'My seat’s full of water. Can we box for a snorkel?'],
  ['Driver', 'Mickey Mouse racing again. Who gave Goofy the strategy laptop?'],
  ['Pit wall', 'Plan B is ready. Has anyone seen Plan A?'],
  ['Driver', 'Box now? The model’s still training.'],
  ['Pit wall', 'Five seconds for track limits. You were halfway to the Bellagio.'],
  ['Driver', 'It worked on localhost. Have you tried restarting the car?'],
  ['Strategy', 'We’re checking. The spreadsheet’s asking for permission to edit.'],
  ['Pit wall', 'That was a personal best. Unfortunately, it was the pit lane.'],
  ['Driver', 'The tyres are fine. The other three, less so.'],
  ['Race control', 'Excessive use of the radio button noted.'],
]
let remaining = []
find('#box').onclick = () => {
  if (!remaining.length) remaining = radio.slice()
  let index = Math.floor(Math.random() * remaining.length)
  if (remaining[index][1] === find('#transcript p').textContent) index = (index + 1) % remaining.length
  const [speaker, line] = remaining.splice(index, 1)[0]
  find('#transcript small').textContent = speaker
  find('#transcript p').textContent = line
}

const certificates = [
  ['2018-s', 'U15 singles', 'Winner'],
  ['2017-d', 'U13 doubles', 'Winner'],
  ['2016-s', 'U13 singles', 'Winner'],
  ['2019-d', 'U15 doubles', 'Runner-up'],
  ['2018-d', 'U17 doubles', 'Third place'],
  ['2014-s', 'U10 singles', 'Runner-up'],
]
const awards = find('#awards')
let selected = 0
function showAward(direction) {
  selected = (selected + direction + certificates.length) % certificates.length
  const [file, event, result] = certificates[selected]
  const title = file.slice(0, 4) + ' · ' + event + ' · ' + result
  find('#certificate').src = '/certificates/' + file + '.jpg'
  find('#certificate').alt = 'Vellore District Badminton Championship, Shyam Prasad, ' + title
  find('.controls strong').textContent = title
  find('.controls small').textContent = selected + 1 + ' / ' + certificates.length
}
find('#gallery').onclick = () => {
  showAward(0)
  awards.showModal()
}
find('.controls button:first-child').onclick = () => showAward(-1)
find('.controls button:last-child').onclick = () => showAward(1)
awards.onkeydown = (e) => {
  if (e.key === 'ArrowLeft') showAward(-1)
  if (e.key === 'ArrowRight') showAward(1)
}
