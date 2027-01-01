import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // The site, plus the editor at /keystatic as its own page so its code
      // never loads on the public site.
      input: { main: 'index.html', keystatic: 'keystatic.html' },
    },
  },
})
