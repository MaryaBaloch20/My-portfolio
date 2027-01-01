import { useEffect, useState } from 'react'
import { nextCaseStudy, type Block, type CaseStudy as CaseStudyData, type Testimonial } from '../content'
import { onLinkClick } from '../router'
import { BookCall } from './SidePanel'

// One picture inside the same rounded frame the cards use. With no image
// saved yet, it shows a grey box in the given shape.
function Frame({ src, alt, shape = 'wide' }: { src: string | null; alt: string; shape?: 'wide' | 'card' }) {
  return (
    <div className="case-media">
      <div className={`case-frame cs-${shape}`}>
        {src ? <img src={src} alt={alt} loading="lazy" decoding="async" /> : <div className="case-placeholder" aria-hidden="true" />}
      </div>
    </div>
  )
}

function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {(text ?? '')
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i} className="cs-para">
            {p}
          </p>
        ))}
    </>
  )
}

function Quote({ t }: { t: Testimonial }) {
  return (
    <figure className="cs-quote">
      <blockquote>“{t.quote}”</blockquote>
      {(t.name || t.company) && (
        <figcaption>
          {t.name} {t.company && <span className="cs-muted">{t.company}</span>}
        </figcaption>
      )}
    </figure>
  )
}

const idFor = (label: string) =>
  label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

function BlockView({ block, name }: { block: Block; name: string }) {
  switch (block.discriminant) {
    case 'text': {
      const { label, heading, paragraphs } = block.value
      return (
        <section className="cs-text" id={label ? idFor(label) : undefined}>
          {label && <h2 className="cs-label">{label}</h2>}
          {heading && <p className="cs-heading">{heading}</p>}
          <Paragraphs text={paragraphs} />
        </section>
      )
    }
    case 'image':
      return (
        <figure>
          <Frame src={block.value.image} alt={block.value.caption || `${name} screen`} />
          {block.value.caption && <figcaption className="cs-caption">{block.value.caption}</figcaption>}
        </figure>
      )
    case 'imagePair':
      return (
        <div className="cs-pair">
          <Frame src={block.value.left} alt={`${name} screen`} shape="card" />
          <Frame src={block.value.right} alt={`${name} screen`} shape="card" />
        </div>
      )
    case 'imageGrid':
      return (
        <div className="cs-pair">
          {block.value.map((src, i) => (
            <Frame key={i} src={src} alt={`${name} screen`} shape="card" />
          ))}
        </div>
      )
    case 'numbers':
      return (
        <div className="cs-numbers">
          {block.value.map((n, i) => (
            <div key={i}>
              <p className="cs-number">{n.value}</p>
              <p className="cs-muted cs-small">{n.label}</p>
            </div>
          ))}
        </div>
      )
    case 'imageNote':
      return (
        <div className="cs-note">
          <Frame src={block.value.image} alt={block.value.heading || `${name} screen`} shape="card" />
          <div>
            {block.value.heading && <p className="cs-heading">{block.value.heading}</p>}
            <Paragraphs text={block.value.note} />
          </div>
        </div>
      )
    case 'testimonial':
      return block.value.quote ? (
        <div className="cs-text">
          <Quote t={block.value} />
        </div>
      ) : null
    default:
      return null
  }
}

// The quiet list of sections on the right, on wide screens only.
function SectionIndex({ labels }: { labels: string[] }) {
  const [active, setActive] = useState(labels[0])
  useEffect(() => {
    const els = labels.map((l) => document.getElementById(idFor(l))).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting)
        if (seen.length) setActive(labels.find((l) => idFor(l) === seen[0].target.id) ?? labels[0])
      },
      { rootMargin: '0px 0px -70% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [labels])

  if (labels.length < 2) return null
  return (
    <nav className="cs-index" aria-label="Sections">
      {labels.map((l) => (
        <a key={l} href={`#${idFor(l)}`} className={l === active ? 'active' : ''}>
          {l}
        </a>
      ))}
    </nav>
  )
}

export default function CaseStudy({ study }: { study: CaseStudyData }) {
  const next = nextCaseStudy(study.slug)
  const labels = study.body.flatMap((b) => (b.discriminant === 'text' && b.value.label ? [b.value.label] : []))
  const facts = [
    ['Year', study.year],
    ['Deliverables', study.deliverables],
    ['Services', study.services],
  ].filter(([, v]) => v)

  return (
    <article className="work case-study">
      <SectionIndex labels={labels} />
      <header className="cs-text cs-top">
        <h1 className="cs-muted">{study.name}</h1>
        {study.line && <p className="cs-lead">{study.line}</p>}
        {facts.length > 0 && (
          <dl className="cs-facts">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="cs-muted">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        )}
        {study.testimonial?.quote && <Quote t={study.testimonial} />}
      </header>

      <Frame src={study.hero ?? study.cover} alt={`${study.name} overview`} />

      <div className="cs-blocks">
        {study.body.map((b, i) => (
          <BlockView key={i} block={b} name={study.name} />
        ))}
      </div>

      <div className="cs-text cs-end">
        <p className="cs-para">Want work like this for your product? Tell me about it on a quick call.</p>
        <BookCall />
      </div>

      {next && (
        <div className="cs-next">
          <p className="cs-muted cs-small">Next case study</p>
          <a href={`/case-studies/${next.slug}`} onClick={onLinkClick} className="cs-next-card case">
            <div>
              <p className="cs-para">{next.name}</p>
              <p className="cs-muted cs-small">{next.line}</p>
            </div>
            <div className="cs-next-thumb">
              <div className="case-frame">
                {next.cover ? (
                  <img src={next.cover} alt="" loading="lazy" decoding="async" />
                ) : (
                  <div className="case-placeholder" aria-hidden="true" />
                )}
              </div>
            </div>
          </a>
        </div>
      )}
    </article>
  )
}
