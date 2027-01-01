import { caseStudies } from '../content'
import { onLinkClick } from '../router'

export default function CaseStudies() {
  return (
    <section className="work cases">
      <div className="cases-intro">
        <h1 className="cases-line">
          {caseStudies.length} projects, from the first problem to the shipped product.
        </h1>
      </div>
      <div className="grid grid-cases">
        {caseStudies.map((c, i) => (
          <a className="case" key={c.slug} href={`/case-studies/${c.slug}`} onClick={onLinkClick}>
            <div className="case-media">
              <div className="case-frame">
                {c.cover ? (
                  <img src={c.cover} alt={`${c.name} mockup`} loading={i < 4 ? 'eager' : 'lazy'} decoding="async" />
                ) : (
                  <div className="case-placeholder" aria-hidden="true" />
                )}
              </div>
            </div>
            <h2 className="case-name">{c.name}</h2>
            <p className="case-line">{c.line}</p>
          </a>
        ))}
      </div>
    </section>
  )
}
