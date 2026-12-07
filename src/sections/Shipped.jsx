import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { useHoverPreview } from '../components/useHoverPreview'
import { shipped } from '../data/site'

export default function Shipped() {
  const list = useRef(null)
  const preview = useRef(null)
  useHoverPreview(list, preview)

  return (
    <section id="shipped" className="ship" data-scene="orbit" data-dim="0.3">
      <header className="sec-head sec-head--small">
        <h2 className="sec-title sec-title--m" data-split="lines">
          Also shipped
        </h2>
        <p className="sec-aside">
          <span className="mono">Live builds</span>
          The product side of my work: apps, sites and an audio plugin.
        </p>
      </header>

      <ul className="table" ref={list}>
        {shipped.map((s, i) => (
          <li key={s.name} data-reveal="up">
            <a className="trow" href={s.href} target="_blank" rel="noopener noreferrer" data-row={i}>
              <span className="trow__name">{s.name}</span>
              <span className="trow__what">{s.what}</span>
              <span className="trow__stack mono">{s.stack}</span>
              <span className="trow__go mono">
                visit <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      {createPortal(
        <div className="preview preview--shot" ref={preview} aria-hidden="true">
          {shipped.map((s) => (
            <div className="preview__item" data-pv key={s.name}>
              <img
                src={s.shot}
                alt=""
                loading="lazy"
                decoding="async"
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
              <span className="preview__tag mono">{s.name}</span>
            </div>
          ))}
        </div>,
        document.body,
      )}
    </section>
  )
}
