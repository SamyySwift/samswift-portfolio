import { useRef } from 'react'
import { gsap } from 'gsap'
import { usePage } from '../engine/react'
import { onScroll, prefersReducedMotion } from '../engine'

// Looping strip on the one clock. Scroll velocity nudges the speed.
export default function Marquee({ items, className = '' }) {
  const track = useRef(null)

  usePage(() => {
    if (prefersReducedMotion()) return
    const tween = gsap.to(track.current, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 })
    const off = onScroll(({ velocity }) => {
      const boost = Math.min(Math.abs(velocity) * 0.25, 5)
      gsap.to(tween, { timeScale: 1 + boost, duration: 0.3, overwrite: true })
      gsap.to(tween, { timeScale: 1, duration: 1.2, delay: 0.3, overwrite: false })
    })
    return () => off()
  })

  const row = items.map((t, i) => (
    <span className="marquee__item" key={i}>
      {t}
      <i className="marquee__dot" />
    </span>
  ))

  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div className="marquee__track" ref={track}>
        {row}
        {row}
      </div>
    </div>
  )
}
