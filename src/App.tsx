import { useEffect } from 'react'
import Header from './components/Header'
import SidePanel from './components/SidePanel'
import Work from './components/Work'
import About from './components/About'
import CaseStudies from './components/CaseStudies'
import CaseStudy from './components/CaseStudy'
import { caseStudyFor } from './content'
import NotFound from './components/NotFound'
import { usePath } from './router'
import { notFoundMeta, pageFor, SITE_URL } from './seo'

function setAttr(selector: string, attr: string, value: string) {
  document.querySelector(selector)?.setAttribute(attr, value)
}

export default function App() {
  const path = usePath()
  const isAbout = path === '/about'
  const page = pageFor(path)
  const study = path.startsWith('/case-studies/') ? caseStudyFor(path.slice('/case-studies/'.length)) : undefined

  // Keep the tab title and link-preview tags right when moving between pages.
  useEffect(() => {
    document.body.dataset.page = isAbout ? 'about' : 'work'
    const title = page?.title ?? notFoundMeta.title
    const description = page?.description ?? notFoundMeta.description
    document.title = title
    setAttr('meta[name="description"]', 'content', description)
    setAttr('meta[property="og:title"]', 'content', title)
    setAttr('meta[property="og:description"]', 'content', description)
    setAttr('meta[name="twitter:title"]', 'content', title)
    setAttr('meta[name="twitter:description"]', 'content', description)
    if (page) {
      const url = `${SITE_URL}${page.path}`
      setAttr('link[rel="canonical"]', 'href', url)
      setAttr('meta[property="og:url"]', 'content', url)
    }
  }, [isAbout, page])

  return (
    <div className={`page ${isAbout ? 'page-about' : 'page-work'}`}>
      <Header path={path} />
      <div className="layout">
        <SidePanel isHome={path === '/'} />
        <main className="main">
          {isAbout ? (
            <About />
          ) : path === '/case-studies' ? (
            <CaseStudies />
          ) : study ? (
            <CaseStudy study={study} />
          ) : page ? (
            <Work />
          ) : (
            <NotFound />
          )}
        </main>
      </div>
    </div>
  )
}
