import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { TLink } from '../engine/react'
import ProceduralCover from '../components/ProceduralCover'
import { useHoverPreview } from '../components/useHoverPreview'
import { projects } from '../data/site'

export const Arrow = ({ className = 'row__arrow' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 19 19 5M7 5h12v12" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
)

export const Cover = ({ p }) =>
  p.image ? <img src={p.image} alt="" loading="lazy" decoding="async" /> : <ProceduralCover seed={p.seed} />

export default function Work() {
  const list = useRef(null)
  const preview = useRef(null)
  useHoverPreview(list, preview)

  return (
    <section id="work" className="work" data-scene="orbit" data-dim="0.75">
      <header className="sec-head">
        <h2 className="sec-title" data-split="lines">
          Selected work
        </h2>
        <p className="sec-aside">
          <span className="mono">{String(projects.length).padStart(2, '0')} projects</span>
          Agents, retrieval, computer vision and automation. Each one links to how it works.
        </p>
      </header>

      <ul className="rows" ref={list}>
        {projects.map((p, i) => (
          <li key={p.slug} data-reveal="up">
            <TLink to={`/work/${p.slug}`} className="row" data-row={i}>
              <span className="row__year mono">{p.year}</span>
              <span className="row__main">
                <span className="row__title">{p.title}</span>
                <span className="row__kicker">{p.kicker}</span>
              </span>
              <span className="row__stack mono">{p.stack.slice(0, 4).join(' / ')}</span>
              <Arrow />
              <span className="row__cover" aria-hidden="true">
                <Cover p={p} />
              </span>
            </TLink>
          </li>
        ))}
      </ul>

      {createPortal(
        <div className="preview" ref={preview} aria-hidden="true">
          {projects.map((p) => (
            <div className="preview__item" data-pv key={p.slug}>
              <Cover p={p} />
            </div>
          ))}
        </div>,
        document.body,
      )}
    </section>
  )
}
