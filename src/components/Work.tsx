import { useEffect, useRef, useState } from 'react'
import { filters, imageUrl, type Category, type Filter } from '../data'
import { work, type WorkItem } from '../content'

const ALT: Record<Category, string> = {
  Web: 'Website design by Marya Baloch',
  Apps: 'App UI design by Marya Baloch',
  Brands: 'Brand design by Marya Baloch',
}

function readFilter(): Filter {
  if (typeof window === 'undefined') return 'All'
  const value = new URLSearchParams(window.location.search).get('work-type-filter')
  return (filters as readonly string[]).includes(value ?? '') ? (value as Filter) : 'All'
}

function Card({ project, index }: { project: WorkItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`card${shown ? ' in' : ''}`}
      style={{ transitionDelay: `${(index % 2) * 80}ms` }}
    >
      {project.video ? (
        <video
          src={project.video}
          poster={project.image ?? undefined}
          autoPlay
          muted
          loop
          playsInline
          aria-label={ALT[project.category]}
        />
      ) : project.framerImage ? (
        <img
          src={imageUrl(project.framerImage, 1024)}
          srcSet={`${imageUrl(project.framerImage, 512)} 512w, ${imageUrl(project.framerImage, 1024)} 1024w, ${imageUrl(project.framerImage, 2048)} 2048w`}
          sizes="(min-width: 1200px) 45vw, (min-width: 810px) 70vw, 100vw"
          width={project.width ?? undefined}
          height={project.height ?? undefined}
          alt={ALT[project.category]}
          loading={index < 4 ? 'eager' : 'lazy'}
          fetchPriority={index < 2 ? 'high' : undefined}
          decoding="async"
        />
      ) : project.image ? (
        <img
          src={project.image}
          alt={ALT[project.category]}
          loading={index < 4 ? 'eager' : 'lazy'}
          decoding="async"
        />
      ) : null}
    </div>
  )
}

export default function Work() {
  const [filter, setFilter] = useState<Filter>(readFilter)

  const choose = (f: Filter) => {
    setFilter(f)
    const url = new URL(window.location.href)
    if (f === 'All') url.searchParams.delete('work-type-filter')
    else url.searchParams.set('work-type-filter', f)
    window.history.replaceState({}, '', url.pathname + url.search)
  }

  const list = filter === 'All' ? work : work.filter((p) => p.category === filter)

  return (
    <section className="work">
      <div className="filters" role="tablist">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            className={filter === f ? 'active' : ''}
            onClick={() => choose(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid" key={filter}>
        {list.map((p, i) => (
          <Card key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}
