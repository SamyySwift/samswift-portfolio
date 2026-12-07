// THE FIELD. One particle cloud, fixed behind the page, re-forms per section:
//   core (hero) -> network (about) -> orbit (work) -> helix (timeline) -> wave (contact)
// One driver: scroll position -> uMorph. Pointer pushes particles away. Drawn on the GSAP ticker.
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { onScroll, isMobile } from '../engine'

gsap.registerPlugin(ScrollTrigger)

const SCENES = { core: 0, network: 1, orbit: 2, helix: 3, wave: 4 }
// Per scene: x offset (world units), y offset, scale, x tilt, brightness.
const LOOK = [
  { x: 1.55, y: 0.15, s: 1.0, rx: 0.0, dim: 1.0 },
  { x: 1.25, y: -0.35, s: 0.85, rx: 0.18, dim: 0.42 },
  { x: 1.8, y: -0.1, s: 1.15, rx: 1.05, dim: 0.4 },
  { x: -2.55, y: 0.0, s: 0.9, rx: 0.15, dim: 0.42 },
  { x: 0.0, y: -2.15, s: 1.15, rx: 0.55, dim: 0.55 },
]

const vert = /* glsl */ `
uniform float uTime, uMorph, uSize, uPixel, uIntro, uTurb, uDim;
uniform vec3 uMouse;
attribute vec3 a0, a1, a2, a3, a4;
attribute vec4 aRand;
varying float vAlpha;
varying float vAccent;
vec3 pick(float k) {
  if (k < 0.5) return a0;
  if (k < 1.5) return a1;
  if (k < 2.5) return a2;
  if (k < 3.5) return a3;
  return a4;
}
void main() {
  float m = clamp(uMorph, 0.0, 4.0);
  float i = floor(m);
  float fr = m - i;
  float f = smoothstep(aRand.x * 0.45, aRand.x * 0.45 + 0.55, fr);
  vec3 p = mix(pick(i), pick(min(i + 1.0, 4.0)), f);
  float mid = sin(f * 3.14159);
  float amp = 0.04 + mid * 0.32 + uTurb;
  p += vec3(
    sin(uTime * 0.7 + p.y * 2.1 + aRand.y * 6.283),
    sin(uTime * 0.6 + p.z * 1.7 + aRand.z * 6.283),
    sin(uTime * 0.5 + p.x * 1.9 + aRand.w * 6.283)
  ) * amp;
  float w4 = smoothstep(3.0, 4.0, m);
  p.y += sin(p.x * 1.6 + uTime * 1.1) * cos(p.z * 1.2 + uTime * 0.7) * 0.28 * w4;

  float it = smoothstep(aRand.x * 0.5, aRand.x * 0.5 + 0.5, uIntro);
  vec3 scatter = normalize(aRand.yzw - 0.5 + 0.001) * (7.0 + aRand.x * 7.0);
  p = mix(scatter, p, it);

  vec4 wp = modelMatrix * vec4(p, 1.0);
  vec2 d = wp.xy - uMouse.xy;
  float dl = length(d);
  wp.xy += normalize(d + 0.0001) * smoothstep(1.15, 0.0, dl) * 0.5;
  vec4 mv = viewMatrix * wp;
  gl_Position = projectionMatrix * mv;

  vAccent = step(0.955, aRand.z);
  float size = uSize * (0.5 + aRand.y * 0.9) * (1.0 + vAccent * 0.7);
  gl_PointSize = size * uPixel / -mv.z;
  vAlpha = (0.3 + aRand.w * 0.7) * uDim * (0.35 + 0.65 * it);
}
`

const frag = /* glsl */ `
uniform vec3 uColA, uColB;
varying float vAlpha;
varying float vAccent;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.06, d) * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(mix(uColA, uColB, vAccent), a);
}
`

// ---------- shapes ----------
const g = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5
function core(n) {
  const out = new Float32Array(n * 3)
  const ga = Math.PI * (3 - Math.sqrt(5))
  for (let k = 0; k < n; k++) {
    let x, y, z
    if (k % 10 < 7) {
      const yy = 1 - (k / (n - 1)) * 2
      const r = Math.sqrt(1 - yy * yy)
      const th = ga * k
      const R = 1.55
      x = Math.cos(th) * r * R
      y = yy * R
      z = Math.sin(th) * r * R
    } else {
      const R = 0.25 + Math.random() * 1.15
      const u = Math.random() * 2 - 1
      const th = Math.random() * Math.PI * 2
      const r = Math.sqrt(1 - u * u)
      x = Math.cos(th) * r * R
      y = u * R
      z = Math.sin(th) * r * R
    }
    out.set([x, y, z], k * 3)
  }
  return out
}
function network(n) {
  const layers = [4, 7, 8, 7, 3]
  const nodes = layers.map((c, li) =>
    Array.from({ length: c }, (_, j) => [-2.6 + li * 1.3, (j - (c - 1) / 2) * 0.56, Math.sin(j * 1.7 + li) * 0.25]),
  )
  const out = new Float32Array(n * 3)
  for (let k = 0; k < n; k++) {
    let p
    if (Math.random() < 0.32) {
      const L = nodes[Math.floor(Math.random() * nodes.length)]
      const a = L[Math.floor(Math.random() * L.length)]
      p = [a[0] + g() * 0.07, a[1] + g() * 0.07, a[2] + g() * 0.07]
    } else {
      const li = Math.floor(Math.random() * (nodes.length - 1))
      const a = nodes[li][Math.floor(Math.random() * nodes[li].length)]
      const b = nodes[li + 1][Math.floor(Math.random() * nodes[li + 1].length)]
      const t = Math.random()
      p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + g() * 0.012, a[2] + (b[2] - a[2]) * t + g() * 0.012]
    }
    out.set(p, k * 3)
  }
  return out
}
function orbit(n) {
  const out = new Float32Array(n * 3)
  for (let k = 0; k < n; k++) {
    const arm = k % 3
    const r = Math.pow(Math.random(), 0.6) * 2.7 + 0.08
    const a = r * 2.1 + (arm * Math.PI * 2) / 3 + g() * (0.32 / (r + 0.3))
    out.set([Math.cos(a) * r, g() * 0.1 * (1.4 - r / 3), Math.sin(a) * r], k * 3)
  }
  return out
}
function helix(n) {
  const out = new Float32Array(n * 3)
  const R = 0.85
  const turns = Math.PI * 6
  for (let k = 0; k < n; k++) {
    let p
    if (Math.random() < 0.8) {
      const t = Math.random()
      const s = k % 2
      const a = t * turns + s * Math.PI
      p = [Math.cos(a) * R + g() * 0.04, (t - 0.5) * 4.8, Math.sin(a) * R + g() * 0.04]
    } else {
      const rung = Math.floor(Math.random() * 28)
      const t = rung / 27
      const a = t * turns
      const u = Math.random()
      const x1 = Math.cos(a) * R
      const z1 = Math.sin(a) * R
      p = [x1 + (-2 * x1) * u, (t - 0.5) * 4.8, z1 + (-2 * z1) * u]
    }
    out.set(p, k * 3)
  }
  return out
}
function wave(n) {
  const out = new Float32Array(n * 3)
  for (let k = 0; k < n; k++) out.set([(Math.random() - 0.5) * 9, 0, (Math.random() - 0.5) * 5], k * 3)
  return out
}

// ---------- runtime ----------
let renderer, scene, camera, points, uni
let sections = []
let anchors = []
let morph = 0
let targetMorph = 0
let targetDim = 1
let dimMul = 1
let turb = 0
let spin = 0
const mouse = new THREE.Vector3(99, 99, 0)
const mouseT = new THREE.Vector3(99, 99, 0)
let started = false

export function supported() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export async function init() {
  const host = document.getElementById('gl')
  if (!host || started) return
  started = true
  const mobile = isMobile()
  const N = mobile ? 7000 : 17000

  renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.75))
  renderer.setSize(innerWidth, innerHeight)
  renderer.domElement.className = 'gl-canvas'
  host.appendChild(renderer.domElement)

  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 0.1, 50)
  camera.position.set(0, 0, 8)

  const geo = new THREE.BufferGeometry()
  const shapes = [core(N), network(N), orbit(N), helix(N), wave(N)]
  geo.setAttribute('position', new THREE.BufferAttribute(shapes[0].slice(), 3))
  shapes.forEach((s, i) => geo.setAttribute(`a${i}`, new THREE.BufferAttribute(s, 3)))
  const rand = new Float32Array(N * 4)
  for (let k = 0; k < rand.length; k++) rand[k] = Math.random()
  geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 4))
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20)

  uni = {
    uTime: { value: 0 },
    uMorph: { value: 0 },
    uSize: { value: mobile ? 26 : 30 },
    uPixel: { value: renderer.getPixelRatio() },
    uIntro: { value: 0 },
    uTurb: { value: 0 },
    uDim: { value: 1 },
    uMouse: { value: mouse },
    uColA: { value: new THREE.Color('#ecebe6') },
    uColB: { value: new THREE.Color('#ff5a1f') },
  }
  const mat = new THREE.ShaderMaterial({
    uniforms: uni,
    vertexShader: vert,
    fragmentShader: frag,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  points = new THREE.Points(geo, mat)
  scene.add(points)

  addEventListener('resize', resize)
  addEventListener('pointermove', pointer, { passive: true })
  ScrollTrigger.addEventListener('refresh', measure)
  onScroll(({ y, velocity }) => {
    targetMorph = morphAt(y)
    targetDim = dimAt(y)
    turb = Math.min(Math.abs(velocity) * 0.004, 0.22)
  })
  gsap.ticker.add(render)
  setSections()
  document.documentElement.classList.add('gl-on')
}

let live = false
export function intro() {
  if (!uni) return
  live = true
  gsap.to(uni.uIntro, { value: 1, duration: 2.6, ease: 'expo.out' })
}

/** Called on every page: read [data-scene] sections and re-measure. */
export function setSections() {
  sections = [...document.querySelectorAll('[data-scene]')]
  measure()
  targetMorph = morphAt(scrollY)
  targetDim = dimAt(scrollY)
}

function measure() {
  anchors = sections.map((s) => ({
    top: s.getBoundingClientRect().top + scrollY,
    scene: SCENES[s.dataset.scene] ?? 0,
    dim: s.dataset.dim ? Number(s.dataset.dim) : 1,
  }))
}

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
/** Optional per-section brightness (data-dim), blended across the same boundaries as the morph. */
function dimAt(y) {
  if (!anchors.length) return 1
  const vh = innerHeight
  const c = y + vh * 0.5
  let i = 0
  for (let k = 0; k < anchors.length; k++) if (c >= anchors[k].top) i = k
  const a = anchors[i]
  const b = anchors[i + 1]
  if (!b) return a.dim
  return a.dim + (b.dim - a.dim) * smooth(b.top - vh * 0.6, b.top + vh * 0.05, c)
}

function morphAt(y) {
  if (!anchors.length) return 0
  const vh = innerHeight
  const c = y + vh * 0.5
  let i = 0
  for (let k = 0; k < anchors.length; k++) if (c >= anchors[k].top) i = k
  const a = anchors[i]
  const b = anchors[i + 1]
  if (!b) return a.scene
  return a.scene + (b.scene - a.scene) * smooth(b.top - vh * 0.6, b.top + vh * 0.05, c)
}

function resize() {
  renderer.setSize(innerWidth, innerHeight)
  camera.aspect = innerWidth / innerHeight
  camera.updateProjectionMatrix()
}

const ndc = new THREE.Vector3()
function pointer(e) {
  ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1, 0.5).unproject(camera)
  const dir = ndc.sub(camera.position).normalize()
  const dist = -camera.position.z / dir.z
  mouseT.copy(camera.position).add(dir.multiplyScalar(dist))
}

const lerp = (a, b, t) => a + (b - a) * t
function render(time, delta) {
  if (document.hidden || !live) return
  const dt = Math.min(delta / 1000, 0.05)
  morph = lerp(morph, targetMorph, Math.min(1, dt * 3.2))
  dimMul = lerp(dimMul, targetDim, Math.min(1, dt * 3))
  uni.uTime.value = time
  uni.uMorph.value = morph
  uni.uTurb.value = lerp(uni.uTurb.value, turb, Math.min(1, dt * 4))
  turb *= 0.92
  mouse.lerp(mouseT, Math.min(1, dt * 6))

  const mobile = innerWidth < 768
  const i = Math.min(Math.floor(morph), 3)
  const f = morph - i
  const A = LOOK[i]
  const B = LOOK[i + 1]
  const narrow = Math.min(1, camera.aspect / 1.6)
  points.position.x = mobile ? 0 : lerp(A.x, B.x, f) * narrow
  points.position.y = lerp(A.y, B.y, f) + (mobile ? 0.42 : 0)
  points.scale.setScalar(lerp(A.s, B.s, f) * (mobile ? 0.62 : 1))
  points.rotation.x = lerp(A.rx, B.rx, f)
  // The network diagram must face the camera: slow the spin and settle it on a front-facing angle.
  const wNet = Math.max(0, 1 - Math.abs(morph - 1))
  spin += dt * (0.07 + uni.uTurb.value * 0.8) * (1 - wNet)
  if (wNet > 0) spin += (Math.round(spin / Math.PI) * Math.PI - spin) * Math.min(1, dt * 2.5 * wNet)
  points.rotation.y = spin + Math.sin(time * 0.3) * 0.3 * wNet
  uni.uDim.value = lerp(A.dim, B.dim, f) * (mobile ? 0.55 : 1) * dimMul

  renderer.render(scene, camera)
}
