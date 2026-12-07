// Generative cover: a small agent graph seeded by the project. Honest generative art, not a screenshot.
function rng(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function buildGraph(seed, count = 16, w = 400, h = 260) {
  const r = rng(seed * 9973)
  const pts = Array.from({ length: count }, () => ({ x: 24 + r() * (w - 48), y: 24 + r() * (h - 48) }))
  const edges = []
  pts.forEach((p, i) => {
    const near = pts
      .map((q, j) => ({ j, d: (p.x - q.x) ** 2 + (p.y - q.y) ** 2 }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)
    near.forEach((o) => {
      const key = i < o.j ? `${i}-${o.j}` : `${o.j}-${i}`
      if (!edges.some((e) => e.key === key)) edges.push({ key, a: i, b: o.j })
    })
  })
  // The "run": walk across the graph left to right through 5 nodes.
  const run = [...pts.keys()].sort((a, b) => pts[a].x - pts[b].x).filter((_, i, arr) => i % Math.floor(arr.length / 5) === 0).slice(0, 6)
  return { pts, edges, run }
}

export default function ProceduralCover({ seed, className = '' }) {
  const { pts, edges, run } = buildGraph(seed)
  const d = run.map((i, k) => `${k ? 'L' : 'M'}${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`).join(' ')
  return (
    <svg className={`cover ${className}`} viewBox="0 0 400 260" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="260" className="cover__bg" />
      <g className="cover__edges">
        {edges.map((e) => (
          <line key={e.key} x1={pts[e.a].x} y1={pts[e.a].y} x2={pts[e.b].x} y2={pts[e.b].y} />
        ))}
      </g>
      <path d={d} className="cover__run" />
      <g className="cover__nodes">
        {pts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={run.includes(i) ? 4.5 : 2.6} className={run.includes(i) ? 'is-run' : ''} />
        ))}
      </g>
    </svg>
  )
}
