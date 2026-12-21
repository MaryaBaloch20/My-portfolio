import { useEffect } from 'react'
import Header from './components/Header'
import SidePanel from './components/SidePanel'
import Work from './components/Work'
import About from './components/About'
import { usePath } from './router'

export default function App() {
  const path = usePath()
  const isAbout = path === '/about'

  useEffect(() => {
    document.body.dataset.page = isAbout ? 'about' : 'work'
  }, [isAbout])

  return (
    <div className={`page ${isAbout ? 'page-about' : 'page-work'}`}>
      <Header path={path} />
      <div className="layout">
        <SidePanel />
        <main className="main">{isAbout ? <About /> : <Work />}</main>
      </div>
    </div>
  )
}
