import { useParams } from 'react-router-dom'
import { TLink, useDocumentTitle } from '../engine/react'
import ArchitectureFigure from '../components/ArchitectureFigure'
import { Cover } from '../sections/Work'
import Roll from '../components/Roll'
import NotFound from './NotFound'
import { getProject, nextProject, site, socials } from '../data/site'

export default function CaseStudy() {
  const { slug } = useParams()
  const p = getProject(slug)
  useDocumentTitle(p ? `${p.title} | Samuel Okon` : 'Not found | Samuel Okon', p?.summary, `/work/${slug}`)
  if (!p) return <NotFound />
  const next = nextProject(p.slug)

  return (
    <article>
      <section id="brief" className="case" data-scene="core">
        <TLink to="/#work" className="case__back mono">
          <Roll>Back to all work</Roll>
        </TLink>
        <p className="case__kicker mono">
          {p.year} · {p.role}
        </p>
        <h1 className="case__title" data-split="lines" data-intro>
          {p.title}
        </h1>
        <p className="case__lede" data-reveal="rise" data-intro data-delay="0.3">
          {p.kicker}. {p.summary}
        </p>

        <div className="case__cover" data-reveal="clip" data-intro data-delay="0.2">
          <Cover p={p} />
        </div>

        <dl className="case__meta">
          <div>
            <dt className="mono">Stack</dt>
            <dd>{p.stack.join(', ')}</dd>
          </div>
          {p.links.length > 0 && (
            <div>
              <dt className="mono">Links</dt>
              <dd className="case__links">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="pill pill--sm">
                    <Roll>{l.label}</Roll>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ))}
              </dd>
            </div>
          )}
        </dl>

        <div className="case__problem">
          <h2 className="mono case__label">The problem</h2>
          <p data-reveal="up">{p.problem}</p>
        </div>
      </section>

      <section id="approach" className="case case--approach" data-scene="network" data-dim="0.6">
        <h2 className="mono case__label">How it works</h2>
        <ol className="steps">
          {p.approach.map((s, i) => (
            <li key={i} data-reveal="up">
              <span className="steps__n mono">{String(i + 1).padStart(2, '0')}</span>
              <p>{s}</p>
            </li>
          ))}
        </ol>
      </section>

      {p.arch && (
        <section id="trace" className="case case--trace" data-scene="network" data-dim="0.22">
          <h2 className="case__trace-title" data-split="lines">
            How the graph flows
          </h2>
          <ArchitectureFigure arch={p.arch} title={p.title} />
        </section>
      )}

      <section id="outcome" className="case case--outcome" data-scene="orbit">
        <h2 className="mono case__label">Outcome</h2>
        <p className="case__outcome" data-split="lines">
          {p.outcome}
        </p>
      </section>

      <section id="next" className="next" data-scene="wave">
        <p className="mono label">Next project</p>
        <TLink to={`/work/${next.slug}`} className="next__link">
          <span className="next__title">{next.title}</span>
          <svg viewBox="0 0 24 24" className="next__arrow" aria-hidden="true">
            <path d="M5 19 19 5M7 5h12v12" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </TLink>
        <p className="next__kicker">{next.kicker}</p>
      </section>

      <footer className="case-foot">
        <p className="case-foot__line">
          Hiring an AI engineer? <a className="ulink" href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <ul className="case-foot__social mono">
          {socials.map((s) => (
            <li key={s.name}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="ulink-plain">
                {s.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </article>
  )
}
