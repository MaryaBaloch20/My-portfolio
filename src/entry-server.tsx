// Used only by the build: renders each page to HTML so search engines and
// link previews get the real content without running JavaScript.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { setServerPath } from './router'

export { pages, notFoundMeta, structuredData, SITE_URL } from './seo'

export function render(path: string) {
  setServerPath(path)
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
