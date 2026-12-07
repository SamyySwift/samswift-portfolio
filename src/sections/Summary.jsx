import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePage } from '../engine/react'
import { prefersReducedMotion } from '../engine'
import { metrics, site } from '../data/site'

gsap.registerPlugin(ScrollTrigger)

export default function Summary() {
  const text = useRef(null)
  const grid = useRef(null)

  usePage(() => {
    if (prefersReducedMotion()) return
    // Words light up as you read, while the field behind forms a neural network.
    const words = text.current.querySelectorAll('.w')
    gsap.set(words, { opacity: 0.16 })
    gsap.to(words, {
      opacity: 1,
      ease: 'none',
      stagger: 0.5,
      scrollTrigger: { trigger: text.current, start: 'top 80%', end: 'bottom 50%', scrub: 0.8 },
    })
    grid.current.querySelectorAll('[data-count]').forEach((el) => {
      const end = Number(el.dataset.count)
      const o = { v: 0 }
      el.textContent = '0'
      gsap.to(o, {
        v: end,
        duration: 1.8,
        ease: 'power3.out',
        onUpdate: () => (el.textContent = String(Math.round(o.v))),
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    })
  })

  return (
    <section id="about" className="about" data-scene="network">
      <h2 className="label mono">About</h2>
      <p className="about__text" ref={text}>
        {site.summary.split(' ').map((w, i) => (
          <span key={i}>
            <span className="w">{w}</span>{' '}
          </span>
        ))}
      </p>

      <ul className="metrics" ref={grid}>
        {metrics.map((m) => (
          <li key={m.label} className="metric" data-reveal="up">
            <span className="metric__value">
              <span data-count={m.value}>{m.value}</span>
              <span className="metric__suffix">{m.suffix}</span>
            </span>
            <span className="metric__label">{m.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
