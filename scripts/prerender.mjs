// Runs after the normal build. Writes a full HTML file for every page in
// src/seo.ts (plus 404.html), with that page's content, title, description,
// share tags and structured data already inside, and writes sitemap.xml.
import { readFileSync, writeFileSync, readdirSync, rmSync, mkdirSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve, dirname } from 'node:path'

const server = await import(pathToFileURL(resolve('dist-server/entry-server.js')).href)
const { render, pages, notFoundMeta, structuredData, SITE_URL } = server

const template = readFileSync('dist/index.html', 'utf8')

const escAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const escText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

function swap(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`)
  return html.replace(pattern, replacement)
}

function setMeta(html, { title, description, url }) {
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${escText(title)}</title>`)
  html = swap(html, /(<meta name="description" content=")[^"]*(")/, `$1${escAttr(description)}$2`)
  html = swap(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${escAttr(title)}$2`)
  html = swap(html, /(<meta property="og:description" content=")[^"]*(")/, `$1${escAttr(description)}$2`)
  html = swap(html, /(<meta name="twitter:title" content=")[^"]*(")/, `$1${escAttr(title)}$2`)
  html = swap(html, /(<meta name="twitter:description" content=")[^"]*(")/, `$1${escAttr(description)}$2`)
  if (url) {
    html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
  } else {
    html = swap(html, /\s*<link rel="canonical" href="[^"]*" \/>/, '')
    html = swap(html, /\s*<meta property="og:url" content="[^"]*" \/>/, '')
    html = swap(html, /<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex" />')
  }
  return html
}

// Load the main font early (only the Latin file; the others load if needed).
const fonts = readdirSync('dist/assets').filter((f) => /^inter-latin-opsz-normal-.*\.woff2$/.test(f))
const fontPreload = fonts
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ')

function build(path, meta, url, page) {
  let html = setMeta(template, { ...meta, url })
  const data = structuredData(path)
  const extraHead = [fontPreload, data && `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`]
    .filter(Boolean)
    .join('\n    ')
  html = swap(html, /\n  <\/head>/, `\n    ${extraHead}\n  </head>`)
  html = swap(html, /<body>/, `<body data-page="${page}">`)
  html = swap(html, /<div id="root"><\/div>/, `<div id="root">${render(path)}</div>`)
  return html
}

for (const p of pages) {
  const url = `${SITE_URL}${p.path}`
  const file = p.path === '/' ? 'dist/index.html' : `dist${p.path}.html`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, build(p.path, p, url, p.path === '/about' ? 'about' : 'work'))
  console.log(`prerendered ${p.path} -> ${file}`)
}
writeFileSync('dist/404.html', build('/404', notFoundMeta, null, 'work'))
console.log('prerendered 404 -> dist/404.html')

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${p.updated}</lastmod></url>`).join('\n')}
</urlset>
`
writeFileSync('dist/sitemap.xml', sitemap)
console.log('wrote dist/sitemap.xml')

rmSync('dist-server', { recursive: true, force: true })
