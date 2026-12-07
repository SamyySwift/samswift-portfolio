// Authored once, before boot(): the particle field, the loader handoff.
import { gsap } from 'gsap'
import { addLoaderTask, ease, isMobile, onPage, prefersReducedMotion, setLoaderExit, setLoaderFormat } from './engine'

let field = null
let introDue = false // the loader has handed off; a late field should intro as soon as it is ready

// The field is loaded as its own chunk so the first paint stays light. On desktop the loader waits
// for it within its time cap; phones don't wait at all. Either way, a field that is ready late
// forms in behind content that is already showing.
if (!prefersReducedMotion()) {
  const ready = import('./gl/field.js').then(async (m) => {
    if (!m.supported()) return
    await m.init()
    field = m
    field.setSections()
    if (introDue) field.intro()
  })
  if (!isMobile()) addLoaderTask(ready)
}

onPage(() => {
  field?.setSections()
})

setLoaderFormat((p) => String(Math.round(p)).padStart(3, '0'))

setLoaderExit((root) =>
  gsap
    .timeline()
    .to(root.querySelectorAll('[data-loader-out]'), { yPercent: -120, duration: 0.6, ease: ease.inOut, stagger: 0.05 })
    .call(
      () => {
        introDue = true
        field?.intro()
      },
      null,
      0.25,
    )
    .to(root, { autoAlpha: 0, duration: 0.6, ease: 'power2.inOut' }, 0.3),
)
