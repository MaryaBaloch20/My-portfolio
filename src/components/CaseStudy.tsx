import type { Block, CaseStudy as CaseStudyData } from '../content'
import { onLinkClick } from '../router'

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
      {text
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i} className="cs-body">
            {p}
          </p>
        ))}
    </>
  )
}

function BlockView({ block, name }: { block: Block; name: string }) {
  switch (block.discriminant) {
    case 'text':
      return (
        <section className="cs-text">
          {block.value.heading && <h2 className="cs-heading">{block.value.heading}</h2>}
          <Paragraphs text={block.value.paragraphs} />
        </section>
      )
    case 'image':
      return (
        <figure className="cs-figure">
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
        <div className="cs-grid">
          {block.value.map((src, i) => (
            <Frame key={i} src={src} alt={`${name} screen`} shape="card" />
          ))}
        </div>
      )
    case 'numbers':
      return (
        <div className="cs-numbers">
          {block.value.map((n, i) => (
            <div key={i} className="cs-number">
              <p className="cs-number-value">{n.value}</p>
              <p className="cs-meta">{n.label}</p>
            </div>
          ))}
        </div>
      )
    case 'imageNote':
      return (
        <div className="cs-note">
          <Frame src={block.value.image} alt={block.value.heading || `${name} screen`} shape="card" />
          <div className="cs-note-text">
            {block.value.heading && <h2 className="cs-heading">{block.value.heading}</h2>}
            <Paragraphs text={block.value.note} />
          </div>
        </div>
      )
    default:
      return null
  }
}

export default function CaseStudy({ study }: { study: CaseStudyData }) {
  return (
    <article className="work case-study">
      <a href="/case-studies" onClick={onLinkClick} className="cs-back">
        All case studies
      </a>
      <header className="cs-top">
        <h1 className="cs-title">{study.name}</h1>
        <dl className="cs-facts">
          {study.role && (
            <div>
              <dt className="cs-meta">Role</dt>
              <dd className="cs-body">{study.role}</dd>
            </div>
          )}
          {study.result && (
            <div>
              <dt className="cs-meta">Result</dt>
              <dd className="cs-body">{study.result}</dd>
            </div>
          )}
        </dl>
      </header>
      <Frame src={study.hero} alt={`${study.name} overview`} />
      <div className="cs-blocks">
        {study.body.map((b, i) => (
          <BlockView key={i} block={b} name={study.name} />
        ))}
      </div>
    </article>
  )
}
