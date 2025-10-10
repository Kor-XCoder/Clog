import { defineEventHandler, setHeader } from 'h3'
import { useRuntimeConfig } from '#imports'

import { getAllBlogPosts } from '../utils/blog'

const STATIC_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: 1.0 },
  { path: '/blog', changefreq: 'weekly', priority: 0.8 },
  { path: '/about', changefreq: 'monthly', priority: 0.6 },
  { path: '/contact', changefreq: 'monthly', priority: 0.6 },
]

const withTrailingSlashTrimmed = (url: string) => url.replace(/\/+$/, '')

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const siteUrl = withTrailingSlashTrimmed(config.public.siteUrl || 'http://localhost:3000')

  const posts = await getAllBlogPosts()

  const urls = [
    ...STATIC_ROUTES.map((route) => ({
      loc: `${siteUrl}${route.path}`,
      changefreq: route.changefreq,
      priority: route.priority.toFixed(1),
      lastmod: new Date().toISOString(),
    })),
    ...posts.map((post) => ({
      loc: `${siteUrl}${post.path}`,
      lastmod: post.date ?? undefined,
      changefreq: 'monthly',
      priority: '0.7',
    })),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls
      .map((url) => {
        const nodes = [
          `<loc>${url.loc}</loc>`,
          url.lastmod ? `<lastmod>${url.lastmod}</lastmod>` : null,
          url.changefreq ? `<changefreq>${url.changefreq}</changefreq>` : null,
          url.priority ? `<priority>${url.priority}</priority>` : null,
        ].filter(Boolean)

        return `  <url>\n    ${nodes.join('\n    ')}\n  </url>`
      })
      .join('\n') +
    '\n</urlset>\n'

  setHeader(event, 'Content-Type', 'application/xml')
  return xml
})
