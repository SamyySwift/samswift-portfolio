// React Router adapter for the engine.
import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { boot, cleanup, enter, leave, onPage, scrollToTarget, setCurtainLabel } from './index'

let navigateFn = null
let busy = false
let pendingNav = false
let pendingHash = ''

/** Navigate with the curtain. `to` may be "/work/x", "/#contact" or "#contact". */
export async function go(to) {
  if (!navigateFn || busy) return
  const [rawPath, hash = ''] = to.split('#')
  const path = rawPath || location.pathname
  if (path === location.pathname) {
    if (hash) scrollToTarget(`#${hash}`)
    return
  }
  busy = true
  pendingNav = true
  pendingHash = hash
  setCurtainLabel(path === "/" ? "Home" : path.replace("/work/", "Work / "))
  await leave()
  cleanup()
  navigateFn(path)
}

export function Engine({ setup }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const lastPath = useRef(pathname)

  useEffect(() => {
    navigateFn = navigate
    boot(setup)
  }, [navigate, setup])

  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    const mine = pendingNav
    pendingNav = false
    ;(async () => {
      if (mine) {
        await enter()
        busy = false
        if (pendingHash) scrollToTarget(`#${pendingHash}`)
        pendingHash = ''
      } else {
        cleanup()
        enter({ transition: false, scrollTop: false })
      }
    })()
  }, [pathname])

  return null
}

/** Run fn on every page load for this component's lifetime (inside the page gsap.context). */
export function usePage(fn) {
  const ref = useRef(fn)
  ref.current = fn
  useEffect(() => onPage((p) => ref.current(p)), [])
}

/** Link that plays the page transition. External or modified clicks fall through. */
export function TLink({ to, children, onClick, ...rest }) {
  const handle = (e) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    go(to)
  }
  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  )
}

/** Per-route title, description and canonical (the SPA's metadata). */
export function useDocumentTitle(title, description, path) {
  useEffect(() => {
    document.title = title
    const set = (sel, attr, val) => document.head.querySelector(sel)?.setAttribute(attr, val)
    if (description) {
      set('meta[name="description"]', 'content', description)
      set('meta[property="og:description"]', 'content', description)
    }
    set('meta[property="og:title"]', 'content', title)
    const url = `https://samswift-portfolio.vercel.app${path || '/'}`
    set('link[rel="canonical"]', 'href', url)
    set('meta[property="og:url"]', 'content', url)
  }, [title, description, path])
}
