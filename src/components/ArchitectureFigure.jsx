import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePage } from '../engine/react'
import { prefersReducedMotion } from '../engine'

gsap.registerPlugin(ScrollTrigger)

const H = 46
const boxW = (label) => Math.max(116, label.length * 8.8 + 38)

function geometry(arch) {
  const byId = Object.fromEntries(arch.nodes.map((n) => [n.id, { ...n, w: boxW(n.label) }]))
  const edges = arch.edges.map(([a, b, label, bend = 0], i) => {
    const A = byId[a]
    const B = byId[b]
    const mx = (A.x + B.x) / 2
    const my = (A.y + B.y) / 2
    const dx = B.x - A.x
    const dy = B.y - A.y
    const len = Math.hypot(dx, dy) || 1
    const cx = mx + (-dy / len) * bend
    const cy = my + (dx / len) * bend
    return {
      i,
      a,
      b,
      label,
      d: `M${A.x} ${A.y} Q${cx} ${cy} ${B.x} ${B.y}`,
      lx: 0.25 * A.x + 0.5 * cx + 0.25 * B.x,
      ly: 0.25 * A.y + 0.5 * cy + 0.25 * B.y,
    }
  })
  return { byId, edges }
}

// Scroll-scrubbed run: an orange pulse draws the agent's happy path edge by edge and lights each node.
export default function ArchitectureFigure({ arch, title }) {
  const ref = useRef(null)
  const { byId, edges } = geometry(arch)
  const runEdges = arch.run.slice(1).map((id, k) => edges.find((e) => e.a === arch.run[k] && e.b === id))

  usePage(() => {
    const root = ref.current
    if (!root || prefersReducedMotion()) {
      root?.classList.add('is-static')
      return
    }
    const nodeEls = Object.fromEntries(arch.nodes.map((n) => [n.id, root.querySelector(`[data-n="${n.id}"] .arch__on`)]))
    const runEls = root.querySelectorAll('.arch__run')
    gsap.set(runEls, { strokeDasharray: 1, strokeDashoffset: 1 })
    gsap.set(Object.values(nodeEls), { autoAlpha: 0 })
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top 72%', end: 'bottom 42%', scrub: 0.6 },
    })
    tl.to(nodeEls[arch.run[0]], { autoAlpha: 1, duration: 0.25 })
    runEls.forEach((el, k) => {
      tl.to(el, { strokeDashoffset: 0, duration: 1 })
      tl.to(nodeEls[arch.run[k + 1]], { autoAlpha: 1, duration: 0.25 }, '>-0.1')
    })
  })

  return (
    <figure className="arch" ref={ref}>
      <svg viewBox="0 0 1000 420" role="img" aria-label={`${title} architecture: ${arch.run.map((id) => byId[id].label).join(', then ')}`}>
        <g className="arch__edges">
          {edges.map((e) => (
            <path key={e.i} d={e.d} className="arch__edge" />
          ))}
        </g>
        <g>
          {runEdges.map((e) => (
            <path key={e.i} d={e.d} className="arch__run" pathLength="1" />
          ))}
        </g>
        <g className="arch__labels">
          {edges
            .filter((e) => e.label)
            .map((e) => (
              <text key={e.i} x={e.lx} y={e.ly - 8} textAnchor="middle">
                {e.label}
              </text>
            ))}
        </g>
        <g>
          {arch.nodes.map((n) => {
            const w = byId[n.id].w
            return (
              <g key={n.id} data-n={n.id} className={`arch__node arch__node--${n.kind}`} transform={`translate(${n.x - w / 2} ${n.y - H / 2})`}>
                <rect width={w} height={H} rx={n.kind === 'gate' ? H / 2 : 2} className="arch__box" />
                <rect width={w} height={H} rx={n.kind === 'gate' ? H / 2 : 2} className="arch__on" />
                <text x={w / 2} y={H / 2 + 5} textAnchor="middle">
                  {n.label}
                </text>
              </g>
            )
          })}
        </g>
      </svg>
      <ol className="arch__list">
        {arch.run.map((id) => (
          <li key={id}>{byId[id].label}</li>
        ))}
      </ol>
    </figure>
  )
}
