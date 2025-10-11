import { join } from 'node:path'
import { readdir, readFile } from 'node:fs/promises'

import matter from 'gray-matter'

const BLOG_DIR = join(process.cwd(), 'content', 'blog')
const BLOG_CACHE_TTL = 5 * 60 * 1000
const isProduction = process.env.NODE_ENV === 'production'

export interface BlogPostMeta {
  title: string
  subtitle?: string
  description?: string
  author?: string
  date?: string
  tags?: string[]
  coverImage?: string
  slug: string
  path: string
}

export interface BlogPost extends BlogPostMeta {
  content: string
}

interface BlogCache {
  posts: BlogPost[]
  bySlug: Record<string, BlogPost>
  timestamp: number
}

declare global {
  // eslint-disable-next-line no-var
  var __blogCache: BlogCache | undefined
}

const getCache = (): BlogCache | undefined => {
  if (!isProduction) {
    return undefined
  }

  const cache = globalThis.__blogCache
  if (!cache) {
    return undefined
  }

  if (Date.now() - cache.timestamp > BLOG_CACHE_TTL) {
    globalThis.__blogCache = undefined
    return undefined
  }

  return cache
}

const storeCache = (posts: BlogPost[]) => {
  if (!isProduction) {
    return
  }

  const bySlug = posts.reduce<Record<string, BlogPost>>((lookup, post) => {
    lookup[post.slug] = post
    return lookup
  }, {})

  globalThis.__blogCache = {
    posts: [...posts],
    bySlug,
    timestamp: Date.now(),
  }
}

const upsertCachePost = (post: BlogPost) => {
  if (!isProduction) {
    return
  }

  const cache = getCache()

  if (!cache) {
    storeCache([post])
    return
  }

  const posts = cache.posts.filter((item) => item.slug !== post.slug)
  posts.push(post)
  posts.sort((a, b) => {
    const dateA = a.date ? new Date(a.date).getTime() : 0
    const dateB = b.date ? new Date(b.date).getTime() : 0
    return dateB - dateA
  })

  storeCache(posts)
}

const parseMarkdown = async (slug: string): Promise<BlogPost> => {
  const filePath = join(BLOG_DIR, `${slug}.md`)
  const source = await readFile(filePath, 'utf8')
  const { data, content } = matter(source)

  const metadata: BlogPostMeta = {
    title: data.title ?? slug,
    subtitle: data.subtitle,
    description: data.description,
    author: data.author,
    date: data.date ? new Date(data.date).toISOString() : undefined,
    tags: Array.isArray(data.tags) ? data.tags : undefined,
    coverImage: typeof data.coverImage === 'string' ? data.coverImage : undefined,
    slug,
    path: `/blog/${slug}`,
  }

  return { ...metadata, content }
}

export const getAllBlogPosts = async (): Promise<BlogPost[]> => {
  const cache = getCache()
  if (cache) {
    return cache.posts
  }

  try {
    const files = await readdir(BLOG_DIR)
    const slugs = files
      .filter((file) => file.endsWith('.md'))
      .map((file) => file.replace(/\.md$/, ''))

    const posts = await Promise.all(slugs.map((slug) => parseMarkdown(slug)))

    const sortedPosts = posts.sort((a, b) => {
      const dateA = a.date ? new Date(a.date).getTime() : 0
      const dateB = b.date ? new Date(b.date).getTime() : 0
      return dateB - dateA
    })

    storeCache(sortedPosts)

    return sortedPosts
  } catch (error: unknown) {
    console.error('[blog] Failed to load posts directory', error)
    return []
  }
}

export const getBlogPostBySlug = async (slug: string): Promise<BlogPost | null> => {
  const cache = getCache()
  const cachedPost = cache?.bySlug[slug]

  if (cachedPost) {
    return cachedPost
  }

  try {
    const post = await parseMarkdown(slug)
    upsertCachePost(post)
    return post
  } catch (error: unknown) {
    console.error(`[blog] Failed to load post: ${slug}`, error)
    return null
  }
}
