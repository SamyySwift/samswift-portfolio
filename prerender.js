// Build-time static HTML for every route, so crawlers, link previews and no-JS visitors get real
// content (one h1, a <main>, links) instead of an empty #root. React replaces this markup on load.
// Writes dist/index.html (home), dist/work/<slug>/index.html (case studies) and dist/404.html.
import fs from 'node:fs'
import path from 'node:path'
import { site, socials, projects, shipped, experience, nextProject } from './src/data/site.js'

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const list = (items, fn) => `<ul>${items.map((x) => `<li>${fn(x)}</li>`).join('')}</ul>`
const contact = () => `
  <h2>Contact</h2>
  <p><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p>
  ${list(socials, (s) => `<a href="${esc(s.href)}">${esc(s.name)} ${esc(s.handle)}</a>`)}`

const shell = (inner) => `<main id="main" class="shell">${inner}</main>`

const home = () =>
  shell(`
  <h1>${esc(site.name)}</h1>
  <p>${esc(site.heroLine)}</p>
  <p>${esc(site.status)}. Based in ${esc(site.city)}.</p>
  <h2>About</h2>
  <p>${esc(site.summary)}</p>
  <h2>Selected work</h2>
  ${list(projects, (p) => `<a href="/work/${p.slug}">${esc(p.title)}</a>: ${esc(p.summary)}`)}
  <h2>Also shipped</h2>
  ${list(shipped, (s) => `<a href="${esc(s.href)}">${esc(s.name)}</a>: ${esc(s.what)} (${esc(s.stack)})`)}
  <h2>Experience</h2>
  ${list(experience, (e) => `<strong>${esc(e.role)}, ${esc(e.company)}</strong> (${esc(e.period)})${list(e.points || [], esc)}`)}
  ${contact()}`)

const caseStudy = (p) => {
  const next = nextProject(p.slug)
  return shell(`
  <p><a href="/">Samuel Okon</a> / <a href="/#work">Work</a></p>
  <h1>${esc(p.title)}</h1>
  <p class="case__lede">${esc(p.kicker)}. ${esc(p.summary)}</p>
  <p>${esc(p.role)}, ${esc(p.year)}. Stack: ${esc(p.stack.join(', '))}.</p>
  <h2>Problem</h2>
  <p>${esc(p.problem)}</p>
  <h2>Approach</h2>
  ${list(p.approach, esc)}
  <h2>Outcome</h2>
  <p>${esc(p.outcome)}</p>
  ${p.links?.length ? list(p.links, (l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`) : ''}
  ${next ? `<p>Next project: <a href="/work/${next.slug}">${esc(next.title)}</a></p>` : ''}
  ${contact()}`)
}

const notFound = () =>
  shell(`<h1>Lost in latent space.</h1><p>This route does not exist.</p><p><a href="/">Back to home</a></p>`)

function page(template, { title, description, url, body, noindex }) {
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(description)}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(title)}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(description)}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace('<div id="root"></div>', `<div id="root">${body.replace(/\n\s*/g, '')}</div>`)
  if (noindex) html = html.replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>')
  return html
}

export default function prerender() {
  let outDir = 'dist'
  return {
    name: 'prerender-routes',
    apply: 'build',
    configResolved(c) {
      outDir = path.resolve(c.root, c.build.outDir)
    },
    closeBundle() {
      const file = path.join(outDir, 'index.html')
      const template = fs.readFileSync(file, 'utf8')
      const read = (re) => template.match(re)?.[1] || ''
      const homeTitle = read(/<title>([^<]*)<\/title>/)
      const homeDesc = read(/<meta name="description" content="([^"]*)"/)

      fs.writeFileSync(file, page(template, { title: homeTitle, description: homeDesc, url: `${site.url}/`, body: home() }))
      for (const p of projects) {
        const dir = path.join(outDir, 'work', p.slug)
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(
          path.join(dir, 'index.html'),
          page(template, { title: `${p.title} | ${site.name}`, description: p.summary, url: `${site.url}/work/${p.slug}`, body: caseStudy(p) }),
        )
      }
      fs.writeFileSync(
        path.join(outDir, '404.html'),
        page(template, { title: `Page not found | ${site.name}`, description: 'This route does not exist.', url: `${site.url}/404`, body: notFound(), noindex: true }),
      )
    },
  }
}
