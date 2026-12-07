// Index-list hover preview: a card that follows the pointer (fine pointers only).
// Rows carry data-row="<index>"; preview children carry data-pv in the same order.
import { gsap } from 'gsap'
import { usePage } from '../engine/react'
import { isTouch, prefersReducedMotion } from '../engine'

export function useHoverPreview(listRef, previewRef) {
  usePage(() => {
    const list = listRef.current
    const prev = previewRef.current
    if (!list || !prev || isTouch()) return
    const items = [...prev.querySelectorAll('[data-pv]')]
    const reduced = prefersReducedMotion()
    const x = gsap.quickTo(prev, 'x', { duration: reduced ? 0.01 : 0.9, ease: 'power3.out' })
    const y = gsap.quickTo(prev, 'y', { duration: reduced ? 0.01 : 0.9, ease: 'power3.out' })
    gsap.set(prev, { autoAlpha: 0, scale: 0.92 })

    const move = (e) => {
      x(e.clientX + 36)
      y(e.clientY - prev.offsetHeight / 2)
    }
    const over = (e) => {
      const row = e.target.closest('[data-row]')
      if (!row) return
      const i = Number(row.dataset.row)
      items.forEach((el, k) => el.classList.toggle('is-on', k === i))
      // Entering without a move (first hover, or the page scrolled under a still pointer):
      // place the card at the pointer at once instead of flying in from the corner.
      if (Number(gsap.getProperty(prev, 'opacity')) < 0.05) {
        gsap.set(prev, { x: e.clientX + 36, y: e.clientY - prev.offsetHeight / 2 })
        x(e.clientX + 36)
        y(e.clientY - prev.offsetHeight / 2)
      }
      gsap.to(prev, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'power3.out', overwrite: 'auto' })
    }
    const leave = () => gsap.to(prev, { autoAlpha: 0, scale: 0.92, duration: 0.25, ease: 'power3.out', overwrite: 'auto' })

    list.addEventListener('pointermove', move)
    list.addEventListener('pointerover', over)
    list.addEventListener('pointerleave', leave)
    return () => {
      list.removeEventListener('pointermove', move)
      list.removeEventListener('pointerover', over)
      list.removeEventListener('pointerleave', leave)
    }
  })
}
