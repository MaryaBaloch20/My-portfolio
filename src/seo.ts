// Search and link-preview settings for each page.
// To add a page: add an entry here, add its route in App.tsx. The build then
// writes its HTML file, its meta tags and its sitemap entry by itself.
import { links } from './data'
import { caseStudies } from './content'

export const SITE_URL = 'https://www.maryadesigns.com'
export const SITE_NAME = 'Marya Baloch'
export const SHARE_IMAGE = `${SITE_URL}/social-preview.jpg`

export type PageMeta = {
  path: string
  title: string
  description: string
  // Day the page's content last changed (YYYY-MM-DD), for the sitemap.
  updated: string
}

export const pages: PageMeta[] = [
  {
    path: '/',
    title: 'Marya Baloch, Product Designer and Design Engineer',
    description:
      'Product designer and design engineer with 5+ years on SaaS dashboards, web apps and design systems. Top Rated on Upwork, working with teams worldwide.',
    updated: '2026-12-30',
  },
  {
    path: '/case-studies',
    title: 'Case Studies | Marya Baloch, Product Designer',
    description:
      'Product design case studies by Marya Baloch: SaaS dashboards, web apps and mobile apps, from the first problem to the shipped product.',
    updated: '2027-01-01',
  },
  {
    path: '/about',
    title: 'About Marya Baloch, Design Engineer from Pakistan',
    description:
      'I started out writing code, then switched to UI/UX design. Five years on, I work with clients around the world and think in logic as much as aesthetics.',
    updated: '2026-12-30',
  },
]

// One page per case study, from the editor's content.
for (const c of caseStudies) {
  pages.push({
    path: `/case-studies/${c.slug}`,
    title: `${c.name} | Case Study by Marya Baloch`,
    description: c.line || `A product design case study by Marya Baloch.`,
    updated: '2027-01-01',
  })
}

export const notFoundMeta = {
  title: 'Page not found | Marya Baloch',
  description: 'This page does not exist. See the work of Marya Baloch, product designer and design engineer.',
}

export const pageFor = (path: string) => pages.find((p) => p.path === path)

const person = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Marya Baloch',
  jobTitle: 'Product Designer and Design Engineer',
  description: 'Product designer and design engineer with a software engineering background and 5+ years of UI/UX work.',
  url: SITE_URL,
  image: SHARE_IMAGE,
  knowsAbout: ['Product design', 'UI/UX design', 'Design engineering', 'Design systems', 'SaaS dashboards', 'Web apps'],
  homeLocation: { '@type': 'Country', name: 'Pakistan' },
  sameAs: [links.linkedin, links.x, links.upwork],
}

// Structured data (JSON-LD) that tells Google who the site is about.
export function structuredData(path: string) {
  const page = pageFor(path)
  if (!page) return null
  const url = `${SITE_URL}${page.path === '/' ? '/' : page.path}`
  const graph: object[] = [
    person,
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: SITE_NAME, publisher: { '@id': `${SITE_URL}/#person` } },
  ]
  if (page.path === '/about') {
    graph.push({
      '@type': 'ProfilePage',
      '@id': `${url}#page`,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: { '@id': `${SITE_URL}/#person` },
    })
  } else {
    graph.push({
      '@type': 'WebPage',
      '@id': `${url}#page`,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#person` },
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
