import { useRef, useState } from 'react'
import Marquee from '../components/Marquee'
import Roll from '../components/Roll'
import { site, socials } from '../data/site'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2200)
    } catch {
      /* clipboard unavailable: the mailto link still works */
    }
  }

  return (
    <section id="contact" className="contact" data-scene="wave">
      <h2 className="label mono">Contact</h2>
      <p className="contact__title" data-split="lines">
        Let&rsquo;s build something that thinks.
      </p>
      <p className="contact__sub">
        I&rsquo;m open to AI engineer roles and contract work. Email is the fastest way to reach me.
      </p>

      <div className="contact__mail">
        <a className="contact__email" href={`mailto:${site.email}`} data-magnetic="0.15">
          <Roll>{site.email}</Roll>
        </a>
        <button className="pill pill--ghost" onClick={copy} type="button">
          <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
        </button>
      </div>

      <ul className="contact__social">
        {socials.map((s) => (
          <li key={s.name}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className="ulink-plain">
              <span className="mono">{s.name}</span> <span>{s.handle}</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>

      <Marquee items={['Open to AI engineer roles', 'LangGraph agents', 'Agentic RAG', 'Computer vision', 'MLOps', 'Based in Abuja']} className="contact__marquee" />

      <footer className="foot mono">
        <span>&copy; {new Date().getFullYear()} Samuel Okon</span>
        <span>Built with React, GSAP and three.js</span>
      </footer>
    </section>
  )
}
