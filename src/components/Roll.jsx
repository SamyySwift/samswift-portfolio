// Letter-roll label: the text slides out and an identical copy slides in. Parent <a>/<button> hover or
// focus drives it (see .roll in site.css).
export default function Roll({ children }) {
  return (
    <span className="roll">
      <span className="roll__a">{children}</span>
      <span className="roll__b" aria-hidden="true">
        {children}
      </span>
    </span>
  )
}
