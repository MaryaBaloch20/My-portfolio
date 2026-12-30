import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/inter/opsz.css'
import '@fontsource/fragment-mono/400.css'
import './styles.css'
import App from './App'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Pages come pre-rendered from the build. Pick up that HTML, unless a work
// filter is in the address (the pre-rendered page always shows "All").
if (root.hasChildNodes() && !window.location.search.includes('work-type-filter')) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
