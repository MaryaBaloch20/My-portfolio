// Writes dist/about.html so the About page has its own canonical link and share URL
// when Google or a chat app reads it (they don't run the site's JavaScript).
import { readFileSync, writeFileSync } from 'node:fs'

const html = readFileSync('dist/index.html', 'utf8')
const about = html
  .replace('<link rel="canonical" href="https://www.maryadesigns.com/" />', '<link rel="canonical" href="https://www.maryadesigns.com/about" />')
  .replace('<meta property="og:url" content="https://www.maryadesigns.com/" />', '<meta property="og:url" content="https://www.maryadesigns.com/about" />')
if (about === html) throw new Error('about-page: canonical tags not found')
writeFileSync('dist/about.html', about)
