import { defineEventHandler, createError } from 'h3'

import { getBlogPostBySlug } from '~/server/utils/blog'

export default defineEventHandler(async (event) => {
  const slug = event.context.params?.slug

  if (!slug) {
    throw createError({ statusCode: 400, statusMessage: '잘못된 요청입니다.' })
  }

  const post = await getBlogPostBySlug(slug)

  if (!post) {
    throw createError({ statusCode: 404, statusMessage: '게시물을 찾을 수 없습니다.' })
  }

  return post
})
