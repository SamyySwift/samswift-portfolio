// Page transitions: an ink curtain labelled with the route. While it covers the page, the particle
// field is lifted above it (html.is-routing), so the cloud stays on screen and re-forms for the new page.
import { gsap } from 'gsap'
import { ease, prefersReducedMotion } from './env'

let current = {
  leave: (c) =>
    gsap
      .timeline()
      .set(c, { autoAlpha: 1 })
      .call(() => document.documentElement.classList.add('is-routing'))
      .fromTo(c.querySelector('.curtain__panel'), { yPercent: 100 }, { yPercent: 0, duration: 0.8, ease: ease.inOut }),
  enter: (c) =>
    gsap
      .timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.9, ease: ease.inOut })
      .set(c, { autoAlpha: 0 })
      .call(() => document.documentElement.classList.remove('is-routing')),
}

const reduced = {
  leave: (c) => gsap.timeline().set(c, { autoAlpha: 1 }).fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.2 }),
  enter: (c) => gsap.to(c, { autoAlpha: 0, duration: 0.2 }),
}

export const setTransition = (t) => {
  current = t
}
const pick = () => (prefersReducedMotion() ? reduced : current)
const curtain = () => document.getElementById('curtain')

export const setCurtainLabel = (text) => {
  const el = document.querySelector('[data-curtain-label]')
  if (el) el.textContent = text
}
export const playLeave = () => Promise.resolve(pick().leave(curtain()))
export const playEnter = () => Promise.resolve(pick().enter(curtain()))
