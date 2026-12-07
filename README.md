# Samuel Okon, portfolio

Personal site of Samuel Okon, AI and automation engineer in Abuja. One particle field sits behind the whole site and re-forms for each section as you scroll: core, network, orbit, helix, wave.

Stack: Vite, React 19, React Router, GSAP (ScrollTrigger, SplitText), Lenis, three.js. Plain CSS with tokens.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/, with prerendered HTML for every route
npx vite preview  # serve the build locally
```

## Where things live

- `src/data/site.js`: all copy and content (projects, experience, stack, credentials, links). Edit here, not in components.
- `src/gl/field.js`: the particle field. Section shapes come from `data-scene` attributes; `data-dim` dims it behind dense text.
- `src/engine/`: scroll, reveals, loader, page transition. Motion is declared with `data-split`, `data-reveal`, `data-intro`, `data-delay`.
- `prerender.js`: writes static HTML for `/`, `/work/<slug>` and `404.html` at build time.
- `public/work/`: screenshots of live projects used in the hover previews.
- `DESIGN.md`: concept, palette, type and build decisions.

## Deploy

Vercel, framework preset Vite. `vercel.json` maps `/work/<slug>` to its prerendered page; unknown paths get `404.html` with a 404 status.

When adding a project, also add its URL to `public/sitemap.xml`.
