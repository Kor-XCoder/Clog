import { defineEventHandler, setHeader } from 'h3'
import { useRuntimeConfig } from '#imports'

const withTrailingSlashTrimmed = (url: string) => url.replace(/\/+$/, '')

export default defineEventHandler((event) => {
  const config = useRuntimeConfig()
  const siteUrl = withTrailingSlashTrimmed(config.public.siteUrl || 'http://localhost:3000')

  const body = [
    'User-agent: *',
    'Disallow:',
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n')

  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return body
})
