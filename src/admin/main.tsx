import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Keystatic } from '@keystatic/core/ui'
import config from '../../keystatic.config'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Keystatic
      // The editor's typing is stricter than the config's; the shape is the same.
      config={config as unknown as Parameters<typeof Keystatic>[0]['config']}
      appSlug={{ envName: 'VITE_KEYSTATIC_GITHUB_APP_SLUG', value: import.meta.env.VITE_KEYSTATIC_GITHUB_APP_SLUG }}
    />
  </StrictMode>,
)
