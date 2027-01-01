// Reads the work and case studies saved from the editor (the JSON files in
// content/). Vite bundles them at build time, so the site stays static.
import type { Category } from './data'

export type WorkItem = {
  slug: string
  title: string
  category: Category
  order: number
  image: string | null
  video: string | null
  framerImage: string | null
  width: number | null
  height: number | null
}

type Img = string | null

export type Block =
  | { discriminant: 'text'; value: { label: string; heading: string; paragraphs: string } }
  | { discriminant: 'image'; value: { image: Img; caption: string } }
  | { discriminant: 'imagePair'; value: { left: Img; right: Img } }
  | { discriminant: 'imageGrid'; value: Img[] }
  | { discriminant: 'numbers'; value: { value: string; label: string }[] }
  | { discriminant: 'imageNote'; value: { image: Img; heading: string; note: string } }
  | { discriminant: 'testimonial'; value: Testimonial }

export type Testimonial = { quote: string; name: string; company: string }

export type CaseStudy = {
  slug: string
  name: string
  line: string
  order: number
  cover: Img
  hero: Img
  year: string
  deliverables: string
  services: string
  testimonial: Testimonial | null
  body: Block[]
}

const slugOf = (path: string) => path.split('/').pop()!.replace(/\.json$/, '')

function load<T>(files: Record<string, unknown>) {
  return Object.entries(files)
    .map(([path, data]) => ({ ...(data as object), slug: slugOf(path) }) as T & { slug: string; order?: number | null })
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || a.slug.localeCompare(b.slug))
}

export const work = load<WorkItem>(import.meta.glob('../content/work/*.json', { eager: true, import: 'default' }))

export const caseStudies = load<CaseStudy>(
  import.meta.glob('../content/case-studies/*.json', { eager: true, import: 'default' }),
).map((c) => ({ ...c, body: c.body ?? [] }))

export const caseStudyFor = (slug: string) => caseStudies.find((c) => c.slug === slug)

// The case study after this one, wrapping round to the first.
export function nextCaseStudy(slug: string) {
  const i = caseStudies.findIndex((c) => c.slug === slug)
  return caseStudies.length > 1 ? caseStudies[(i + 1) % caseStudies.length] : undefined
}
