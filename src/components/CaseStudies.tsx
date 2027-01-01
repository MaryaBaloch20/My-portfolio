import { caseStudies } from '../data'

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
          <article className="case" key={c.name}>
            <div className="case-media">
              <div className="case-frame">
                {c.image ? (
                  <img src={c.image} alt={`${c.name} mockup`} loading={i < 4 ? 'eager' : 'lazy'} decoding="async" />
                ) : (
                  <div className="case-placeholder" aria-hidden="true" />
                )}
              </div>
            </div>
            <h2 className="case-name">{c.name}</h2>
            <p className="case-line">{c.line}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
