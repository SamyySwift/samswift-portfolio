import { credentials } from '../data/site'

const Ext = ({ href, children }) =>
  href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="ulink">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    children
  )

export default function Credentials() {
  const { education, certs, awards } = credentials
  return (
    <section id="credentials" className="creds" data-scene="helix" data-dim="0.5">
      <header className="sec-head sec-head--small">
        <h2 className="sec-title sec-title--m" data-split="lines">
          Education and awards
        </h2>
      </header>

      <div className="creds__grid">
        <div className="creds__col" data-reveal="up">
          <h3 className="mono creds__label">Education</h3>
          <p className="creds__big">{education.degree}</p>
          <p>
            {education.school}, {education.year}
          </p>
          <p className="creds__muted">{education.detail}</p>

          <h3 className="mono creds__label creds__label--gap">Awards</h3>
          <ul className="creds__list">
            {awards.map((a) => (
              <li key={a.name}>
                <Ext href={a.href}>{a.name}</Ext> <span className="creds__muted">{a.by}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="creds__col" data-reveal="up" data-delay="0.1">
          <h3 className="mono creds__label">Certificates</h3>
          <ul className="creds__list creds__list--ruled">
            {certs.map((c) => (
              <li key={c.name}>
                <span className="creds__issuer mono">{c.issuer}</span>
                <Ext href={c.href}>{c.name}</Ext>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
