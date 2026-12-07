import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { TLink } from '../engine/react'
import { onScroll, startScroll, stopScroll } from '../engine'
import Roll from './Roll'
import { site } from '../data/site'

const links = [
  { to: '/#work', label: 'Work' },
  { to: '/#experience', label: 'Experience' },
  { to: '/#stack', label: 'Stack' },
  { to: '/#contact', label: 'Contact' },
]

export default function Header() {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(
    () =>
      onScroll(({ y, velocity }) => {
        const el = ref.current
        if (!el) return
        el.classList.toggle('is-scrolled', y > 40)
        if (y < 160 || velocity < -0.5) el.classList.remove('is-hidden')
        else if (velocity > 0.5) el.classList.add('is-hidden')
      }),
    [],
  )

  useEffect(() => {
    if (!open) return
    stopScroll()
    const key = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', key)
    return () => {
      removeEventListener('keydown', key)
      startScroll()
    }
  }, [open])

  return (
    <>
      <header className="header" ref={ref} data-open={open ? '' : undefined}>
        <TLink to="/" className="header__brand" aria-current={pathname === '/' ? 'page' : undefined}>
          <span className="header__mark" aria-hidden="true" />
          <Roll>{site.name}</Roll>
        </TLink>
        <nav className="header__nav" aria-label="Primary">
          {links.map((l) => (
            <TLink key={l.to} to={l.to} className="header__link">
              <Roll>{l.label}</Roll>
            </TLink>
          ))}
        </nav>
        <TLink to="/#contact" className="pill pill--sm header__cta" data-magnetic="0.25">
          <Roll>Let&rsquo;s talk</Roll>
        </TLink>
        <button className="header__menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <i /> <i />
        </button>
      </header>

      <div id="menu" className={`menu${open ? ' is-open' : ''}`} hidden={!open}>
        <nav aria-label="Mobile">
          {links.map((l, i) => (
            <TLink key={l.to} to={l.to} className="menu__link" onClick={() => setOpen(false)} style={{ '--i': i }}>
              {l.label}
            </TLink>
          ))}
        </nav>
        <p className="menu__meta">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />
          {site.city}
        </p>
      </div>
    </>
  )
}
