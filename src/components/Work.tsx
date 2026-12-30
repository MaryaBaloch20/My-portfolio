import { useEffect, useRef, useState } from 'react'
import { filters, imageUrl, projects, type Filter, type Project } from '../data'

const ALT: Record<Project['category'], string> = {
  Web: 'Website design by Marya Baloch',
  Apps: 'App UI design by Marya Baloch',
  Brands: 'Brand design by Marya Baloch',
}

function readFilter(): Filter {
  if (typeof window === 'undefined') return 'All'
  const value = new URLSearchParams(window.location.search).get('work-type-filter')
  return (filters as readonly string[]).includes(value ?? '') ? (value as Filter) : 'All'
}

function Card({ project, index }: { project: Project; index: number }) {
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
      <img
        src={imageUrl(project.image, 1024)}
        srcSet={`${imageUrl(project.image, 512)} 512w, ${imageUrl(project.image, 1024)} 1024w, ${imageUrl(project.image, 2048)} 2048w`}
        sizes="(min-width: 1200px) 45vw, (min-width: 810px) 70vw, 100vw"
        width={project.width}
        height={project.height}
        alt={ALT[project.category]}
        loading={index < 4 ? 'eager' : 'lazy'}
        fetchPriority={index < 2 ? 'high' : undefined}
        decoding="async"
      />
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

  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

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
          <Card key={p.image} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}
