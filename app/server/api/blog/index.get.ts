import { defineEventHandler, getQuery } from 'h3'

import { getAllBlogPosts } from '~/server/utils/blog'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const limit = query.limit ? Number.parseInt(String(query.limit), 10) : undefined
  const posts = await getAllBlogPosts()

  if (limit && Number.isFinite(limit)) {
    return posts.slice(0, limit).map(({ content: _content, html: _html, ...meta }) => meta)
  }

  return posts.map(({ content: _content, html: _html, ...meta }) => meta)
})
