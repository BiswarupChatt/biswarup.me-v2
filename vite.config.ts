import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react-swc'
import { pages } from './src/data/pages'
import { profile } from './src/data/profile'

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')

// Fills {{key}} in index.html from src/data/profile.ts, so crawlers that
// don't run JavaScript see the same details as the app.
const profileHtml: Plugin = {
  name: 'profile-html',
  transformIndexHtml: (html: string) =>
    html.replace(/\{\{(\w+)\}\}/g, (_match, key: string) => {
      if (!(key in profile)) {
        throw new Error(`index.html uses unknown profile key "${key}"`)
      }
      return escapeHtml(String(profile[key as keyof typeof profile]))
    }),
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(({ path }) => `  <url><loc>${profile.siteUrl}${path}</loc></url>`).join('\n')}
</urlset>
`

const robots = `User-agent: *
Allow: /

Sitemap: ${profile.siteUrl}/sitemap.xml
`

const seoFiles: Plugin = {
  name: 'seo-files',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), profileHtml, seoFiles],
  test: {
    environment: 'jsdom',
  },
})
