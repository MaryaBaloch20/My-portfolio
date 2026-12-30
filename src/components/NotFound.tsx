import { onLinkClick } from '../router'

export default function NotFound() {
  return (
    <section className="not-found">
      <h1 className="not-found-title">This page doesn't exist.</h1>
      <a href="/" onClick={onLinkClick} className="not-found-link">
        See my work
      </a>
    </section>
  )
}
