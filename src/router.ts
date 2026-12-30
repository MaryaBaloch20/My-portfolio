import { useEffect, useState } from 'react'

const listeners = new Set<() => void>()

// Path used while the build pre-renders a page (there is no window then).
let serverPath = '/'
export function setServerPath(path: string) {
  serverPath = path
}

const currentPath = () => (typeof window === 'undefined' ? serverPath : window.location.pathname)

export function navigate(to: string) {
  const url = new URL(to, window.location.href)
  if (url.pathname + url.search === window.location.pathname + window.location.search && !url.hash) return
  window.history.pushState({}, '', url.pathname + url.search + url.hash)
  listeners.forEach((l) => l())
  if (url.hash) {
    requestAnimationFrame(() => document.getElementById(url.hash.slice(1))?.scrollIntoView())
  } else {
    window.scrollTo(0, 0)
  }
}

export function usePath() {
  const [path, setPath] = useState(currentPath)
  useEffect(() => {
    const update = () => setPath(window.location.pathname)
    listeners.add(update)
    window.addEventListener('popstate', update)
    return () => {
      listeners.delete(update)
      window.removeEventListener('popstate', update)
    }
  }, [])
  return path.replace(/\/+$/, '') || '/'
}

export function onLinkClick(e: React.MouseEvent<HTMLAnchorElement>) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
  const href = e.currentTarget.getAttribute('href')
  if (!href || href.startsWith('http')) return
  e.preventDefault()
  navigate(href)
}
