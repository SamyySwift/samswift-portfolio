# Samuel Okon portfolio: design record

## Brief
- Subject: Samuel Okon, AI and automation engineer in Abuja (LangGraph agents, agentic RAG, computer vision, MLOps).
- Audience: recruiters and hiring managers for AI engineer roles.
- Job: get the call. Show real systems, how they work, and how to reach him in under a minute.
- Content sources: résumé PDF and the SamyySwift GitHub READMEs. No invented metrics.

## Concept card ("Latent space", v2)
- Idea: one particle cloud lives behind the whole site and re-forms into a new shape for each chapter, the way a model moves through its latent space.
- Anchor: Samuel's work is turning raw data into structure (networks, graphs, embeddings).
- Shapes: core (hero) -> neural network (about) -> galaxy orbit (work) -> double helix (experience, a timeline) -> signal wave (contact).
- Signature: the scroll-driven morph (`src/gl/field.js`). One driver: scroll position to `uMorph`. Pointer pushes particles away; scroll speed adds turbulence.
- Motion verb: drift and re-form. Text rises out of line masks; nothing bounces.
- Idle: the field keeps drifting and rotating at rest (GSAP ticker, paused when the tab is hidden).
- Screenshot: the hero, "Samuel Okon" in huge Clash Display over a glowing particle core.

v1 ("The Agent Run", light editorial with a trace spine) was rejected by the owner as too plain and too gimmicky.

## System
- Palette: ground #060608, ink #ecebe6, muted #8e8d95, line ecebe6 at 13%, accent ember #ff5a1f (state, links, the 10% of particles that glow), card #0d0d11.
- Type: Clash Display 500/600 (display), Switzer 400/500 (text), JetBrains Mono 400 (labels, data).
- Shape: square cards and rules, pills for actions.
- Hover: primary links roll their label (`Roll`), rows indent with an ember rule drawing in, pills flood ember. Utility links change color only.
- Reduced motion: no WebGL (an ember glow stands in), no smooth scroll, no scrub, all content visible.

## Build decisions
- Every route ships real HTML (`prerender.js`, a Vite plugin): `dist/index.html`, `dist/work/<slug>/index.html`, `dist/404.html`. Crawlers, link previews and no-JS visitors read one h1, a main landmark and the content; React replaces it on load. Vercel serves `404.html` with a real 404 status.
- The loader's 1.1 s floor and 2.6 s cap count from navigation start, so a slow phone never waits longer. If the particle field is not ready by then, it forms in after the page shows.
- Case-page lede uses `data-reveal="rise"` (transform only, no opacity) so it paints at mount and stays the LCP element.
- "Also shipped" lists only deployments that were live on 2026-12-06 (Sarkin Mota, Ziptech, Future Scout and CEBAR were down or stuck loading and were left out). Screenshots in `public/work/` are captures of the live sites.

## Pages
- `/`: hero, about + metrics, selected work (index with pointer preview), also shipped, experience (sticky stage), stack, education and awards, contact.
- `/work/:slug`: case study with an architecture figure whose run draws in on scroll.
- 404: "Lost in latent space."
