import { useEffect, useRef, useState } from 'react'
import { links, testimonials } from '../data'
import { onLinkClick } from '../router'
import { PhoneCallIcon } from './Icons'

const SLIDE_MS = 8000
const SPARKS = [
  [9, 30],
  [22, 68],
  [37, 22],
  [50, 74],
  [63, 34],
  [76, 64],
  [90, 26],
]

export function BookCall() {
  return (
    <a className="book-call" href={links.bookCall} target="_blank" rel="noopener noreferrer">
      <span className="book-call-sparks" aria-hidden="true">
        {SPARKS.map(([left, top], i) => (
          <i key={i} style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${i * -0.47}s` }} />
        ))}
      </span>
      <span className="book-call-label">Book a call</span>
      <PhoneCallIcon size={17} />
    </a>
  )
}

function Hero({ isHome }: { isHome: boolean }) {
  // The page's main heading on Work; on other pages it's a secondary heading.
  const Title = isHome ? 'h1' : 'h2'
  return (
    <div className="hero">
      <div className="hero-text">
        <a className="pill" href="/about#pricing" onClick={onLinkClick}>
          <span className="pill-muted">From</span>{' '}Last 5 Years
        </a>
        <Title className="hero-title">
          Design + Engineering partner <span className="muted">for startups &amp; companies.</span>
        </Title>
        <p className="hero-body">
          Most designers hand you beautiful screens. I hand you screens that make sense to build, because I spent
          four years studying how to build them :)
        </p>
      </div>
      <BookCall />
    </div>
  )
}

function Testimonials() {
  const [index, setIndex] = useState(0)
  const [cycle, setCycle] = useState(0)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    timer.current = window.setTimeout(() => {
      setIndex((i) => (i + 1) % testimonials.length)
      setCycle((c) => c + 1)
    }, SLIDE_MS)
    return () => window.clearTimeout(timer.current)
  }, [index, cycle])

  const next = () => {
    setIndex((i) => (i + 1) % testimonials.length)
    setCycle((c) => c + 1)
  }

  return (
    <div className="testimonial-wrap">
      <div className="hatch" aria-hidden="true" />
      <div className="testimonial" onClick={next} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && next()}>
        <div className="progress" aria-hidden="true">
          {testimonials.map((_, i) => (
            <span key={i} className="progress-seg">
              <span
                key={i === index ? `on-${cycle}` : 'off'}
                className={`progress-fill${i === index ? ' running' : ''}`}
                style={{ animationDuration: `${SLIDE_MS}ms` }}
              />
            </span>
          ))}
        </div>
        <span className="corner tl" aria-hidden="true" />
        <span className="corner tr" aria-hidden="true" />
        <span className="corner bl" aria-hidden="true" />
        <span className="corner br" aria-hidden="true" />
        <div className="testimonial-slides">
          {testimonials.map((t, i) => (
            <figure key={t.name} className={`slide${i === index ? ' active' : ''}`} aria-hidden={i !== index}>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <span className="avatars">
                  <img src={t.photo} alt="" width={36} height={36} loading="lazy" />
                  <img src={t.logo} alt="" width={36} height={36} loading="lazy" />
                </span>
                <span className="who">
                  <span className="who-name">{t.name}</span>
                  <span className="who-role">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function SidePanel({ isHome }: { isHome: boolean }) {
  return (
    <aside className="side">
      <Hero isHome={isHome} />
      <div className="side-fill" aria-hidden="true" />
      <Testimonials />
    </aside>
  )
}
