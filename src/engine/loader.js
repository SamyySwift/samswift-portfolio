// First-load sequence. Progress follows REAL work (fonts + critical images), with a floor so it
// reads as intentional and a ceiling so it never becomes a usability problem.
import { gsap } from 'gsap'
import { ease, prefersReducedMotion } from './env'

let format = (p) => String(Math.round(p)).padStart(3, '0')
export const setLoaderFormat = (fn) => {
  format = fn
}
let exit = null
export const setLoaderExit = (fn) => {
  exit = fn
}

const extra = []
/** Add real work (e.g. WebGL init) the loader should wait for. */
export const addLoaderTask = (p) => {
  extra.push(Promise.resolve(p).catch(() => {}))
}

// Seconds from navigation start. A repeat visit in the same session gets a short pass.
const seen = (() => {
  try {
    return sessionStorage.getItem('loaded') === '1'
  } catch {
    return false
  }
})()
const MIN = seen ? 0.3 : 1.1
const MAX = seen ? 1 : 1.8

function criticalAssets() {
  const imgs = [...document.querySelectorAll('img[data-critical], [data-intro] img')]
  return [document.fonts.ready, ...extra, ...imgs.map((i) => (i.complete ? Promise.resolve() : i.decode().catch(() => {})))]
}

export async function runLoader() {
  const root = document.getElementById('loader')
  if (!root) return
  if (prefersReducedMotion()) {
    await Promise.race([Promise.all(criticalAssets()), wait(Math.max(0, MAX - performance.now() / 1000))])
    await gsap.to(root, { autoAlpha: 0, duration: 0.3 })
    return finish(root)
  }
  const count = root.querySelector('[data-loader-count]')
  const bar = root.querySelector('[data-loader-bar]')
  const tasks = criticalAssets()
  let done = 0
  // Already past the cap when the script ran (slow network): no count-up, straight to the exit.
  const shown = { v: performance.now() / 1000 > MAX ? 100 : 0 }
  const target = { v: 0 }
  tasks.forEach((t) =>
    t.then(() => {
      done++
      target.v = (done / tasks.length) * 100
    }),
  )
  // MIN/MAX count from navigation start (performance.now() is 0 there), not from when this script
  // ran: on a slow connection the visitor has already waited for the JS, so the loader shortens.
  const start = 0

  await new Promise((resolve) => {
    let last = performance.now()
    const tick = () => {
      const now = performance.now()
      const dt = Math.min((now - last) / 1000, 0.25)
      last = now
      const elapsed = (now - start) / 1000
      const timeCap = Math.min(100, (elapsed / MIN) * 100)
      const goal = elapsed > MAX ? 100 : Math.min(target.v, timeCap)
      shown.v += (goal - shown.v) * (1 - Math.exp(-dt * 9))
      if (goal === 100 && shown.v > 99.5) shown.v = 100
      if (count) count.textContent = format(shown.v)
      if (bar) bar.style.transform = `scaleX(${shown.v / 100})`
      if (shown.v === 100) {
        gsap.ticker.remove(tick)
        resolve()
      }
    }
    gsap.ticker.add(tick)
  })

  if (exit) {
    await exit(root)
    return finish(root)
  }
  await gsap
    .timeline()
    .to(root.querySelectorAll('[data-loader-out]'), { yPercent: -110, duration: 0.7, ease: ease.inOut, stagger: 0.05 })
    .to(root, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, ease: ease.inOut }, '-=0.35')
  finish(root)
}

function finish(root) {
  try {
    sessionStorage.setItem('loaded', '1')
  } catch {
    /* private mode: no repeat-visit shortcut */
  }
  root.hidden = true
  document.documentElement.classList.add('is-loaded')
}

const wait = (s) => new Promise((r) => setTimeout(r, s * 1000))
