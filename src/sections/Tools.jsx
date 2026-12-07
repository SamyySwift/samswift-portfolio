import { tools } from '../data/site'

export default function Tools() {
  return (
    <section id="stack" className="tools" data-scene="helix" data-dim="0.45">
      <header className="sec-head">
        <h2 className="sec-title" data-split="lines">
          Stack
        </h2>
        <p className="sec-aside">
          <span className="mono">Daily tools</span>
          What I reach for when a model has to leave the notebook.
        </p>
      </header>
      <dl className="registry">
        {tools.map((g) => (
          <div className="registry__row" key={g.group} data-reveal="up">
            <dt className="mono">{g.group}</dt>
            <dd>
              {g.items.map((it) => (
                <span className="chip" key={it}>
                  {it}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
