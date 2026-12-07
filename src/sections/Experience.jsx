import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePage } from '../engine/react'
import { prefersReducedMotion } from '../engine'
import { experience } from '../data/site'

gsap.registerPlugin(ScrollTrigger)

// The run log. A sticky stage on the left reads out whichever entry crosses the middle of the viewport.
export default function Experience() {
  const root = useRef(null)

  usePage(() => {
    if (prefersReducedMotion()) return
    const stage = [...root.current.querySelectorAll('.log__stage-item')]
    const entries = [...root.current.querySelectorAll('.entry')]
    gsap.set(stage, { autoAlpha: 0, yPercent: 14 })
    let current = -1
    const show = (i) => {
      if (i === current) return
      if (current >= 0) gsap.to(stage[current], { autoAlpha: 0, yPercent: -14, duration: 0.45, ease: 'power3.out', overwrite: true })
      gsap.fromTo(stage[i], { autoAlpha: 0, yPercent: 14 }, { autoAlpha: 1, yPercent: 0, duration: 0.7, ease: 'expo.out', overwrite: true })
      entries.forEach((e, k) => e.classList.toggle('is-active', k === i))
      current = i
    }
    entries.forEach((e, i) => {
      ScrollTrigger.create({
        trigger: e,
        start: 'top 58%',
        end: 'bottom 58%',
        onToggle: (self) => self.isActive && show(i),
      })
    })
    // Scrubbed rule that draws down the log as you read it.
    gsap.fromTo(
      root.current.querySelector('.log__rule i'),
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: root.current.querySelector('.log__entries'), start: 'top 58%', end: 'bottom 58%', scrub: true },
      },
    )
  })

  return (
    <section id="experience" className="log" data-scene="helix" data-dim="0.6" ref={root}>
      <header className="sec-head">
        <h2 className="sec-title" data-split="lines">
          Experience
        </h2>
        <p className="sec-aside">
          <span className="mono">2020 to now</span>
          From data science internships to leading an AI product, in order.
        </p>
      </header>

      <div className="log__grid">
        <div className="log__stage" aria-hidden="true">
          <div className="log__stage-inner">
            {experience.map((e) => (
              <div className="log__stage-item" key={e.company}>
                <span className="log__period mono">{e.period}</span>
                <span className="log__company">{e.company}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="log__entries">
          <span className="log__rule" aria-hidden="true">
            <i />
          </span>
          {experience.map((e, i) => (
            <article className={`entry${i === 0 ? ' is-active' : ''}`} key={e.company}>
              <p className="entry__period mono">{e.period}</p>
              <h3 className="entry__company">{e.company}</h3>
              <p className="entry__role">
                {e.role} <span className="entry__place">{e.place}</span>
              </p>
              <ul className="entry__points">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
