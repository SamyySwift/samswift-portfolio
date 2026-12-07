import { TLink, useDocumentTitle } from '../engine/react'
import Roll from '../components/Roll'

export default function NotFound() {
  useDocumentTitle('Page not found | Samuel Okon', 'This route does not exist.', '/404')
  return (
    <section id="error" className="nf" data-scene="orbit" data-dim="0.55">
      <p className="mono nf__code">404</p>
      <h1 className="nf__title" data-split="lines" data-intro>
        Lost in latent space.
      </h1>
      <p className="nf__sub" data-reveal="up" data-intro data-delay="0.3">
        The page you followed does not exist, or it moved. The way back is below.
      </p>
      <TLink to="/" className="pill" data-magnetic="0.3">
        <Roll>Back to home</Roll>
      </TLink>
    </section>
  )
}
