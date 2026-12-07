import { useRef } from 'react'
import { gsap } from 'gsap'
import { TLink, usePage } from '../engine/react'
import Roll from '../components/Roll'
import { site } from '../data/site'

export default function Hero() {
  const clock = useRef(null)

  usePage(() => {
    // Local time in Abuja, so a recruiter in another time zone knows when a call lands.
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: site.tz })
    const set = () => {
      if (clock.current) clock.current.textContent = fmt.format(new Date())
    }
    set()
    const call = gsap.delayedCall(1, function loop() {
      set()
      call.restart(true)
    })
    // Name drifts apart slightly as the hero leaves.
    gsap.to('.hero__line--1', { xPercent: -6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
    gsap.to('.hero__line--2', { xPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
    return () => call.kill()
  })

  return (
    <section id="top" className="hero" data-scene="core">
      <div className="hero__meta" data-reveal="fade" data-intro data-delay="0.6">
        <p className="hero__status">
          <i className="dot" /> {site.status}
        </p>
        <p className="mono hero__where">
          {site.city} · <span ref={clock}>--:--</span> WAT
        </p>
      </div>

      <h1 className="hero__title">
        <span className="hero__line hero__line--1" data-split="chars" data-intro>
          Samuel
        </span>{' '}
        <span className="hero__line hero__line--2" data-split="chars" data-intro data-delay="0.1">
          Okon
        </span>
      </h1>

      <div className="hero__foot">
        <p className="hero__role" data-split="lines" data-intro data-delay="0.45">
          {site.heroLine}
        </p>
        <div className="hero__actions" data-reveal="up" data-intro data-delay="0.8">
          <TLink to="/#work" className="pill pill--solid" data-magnetic="0.3">
            <Roll>See the work</Roll>
          </TLink>
          <TLink to="/#contact" className="pill" data-magnetic="0.3">
            <Roll>Get in touch</Roll>
          </TLink>
        </div>
      </div>
      <span className="hero__scroll mono" aria-hidden="true">
        Scroll
      </span>
    </section>
  )
}
