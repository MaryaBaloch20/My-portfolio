# Marya Baloch portfolio

A coded copy of my Framer portfolio (whymarya.framer.website), built with React, TypeScript and Vite.

## Pages

- `/` Work: intro, rotating client reviews and the project gallery with All / Web / Apps / Brands filters
- `/about` About: story, photo and experience list

## Editing content

Everything you'd change lives in `src/data.ts`: projects (image + category), reviews, experience and links.
Project images load from Framer's image CDN (`framerusercontent.com`), the same files the Framer site uses.

## Search (SEO)

Page titles, descriptions and sitemap dates live in `src/seo.ts`. The build pre-renders each page listed there
into its own HTML file (with its content, meta tags and structured data), writes `404.html` and `sitemap.xml`.
To add a page: add it to `pages` in `src/seo.ts` and give it a route in `src/App.tsx`.

## Run locally

```bash
npm install
npm run dev
```

## Deploy on Vercel

1. In Vercel, click **Add New… → Project** and import `MaryaBaloch20/My-portfolio`.
2. Keep the detected settings (Framework: Vite, Build command `npm run build`, Output `dist`).
3. Click **Deploy**. Every push to `main` redeploys automatically.
