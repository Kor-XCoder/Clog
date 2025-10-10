import { join } from 'node:path'
import { readdir, readFile } from 'node:fs/promises'

import matter from 'gray-matter'
import { marked } from 'marked'

const BLOG_DIR = join(process.cwd(), 'content', 'blog')

export interface BlogPostMeta {
  title: string
  subtitle?: string
  description?: string
  author?: string
  date?: string
  tags?: string[]
  slug: string
  path: string
}

export interface BlogPost extends BlogPostMeta {
  content: string
  html: string
}

const parseMarkdown = async (slug: string): Promise<BlogPost> => {
  const filePath = join(BLOG_DIR, `${slug}.md`)
  const source = await readFile(filePath, 'utf8')
  const { data, content } = matter(source)
  const html = marked.parse(content)

  const metadata: BlogPostMeta = {
    title: data.title ?? slug,
    subtitle: data.subtitle,
    description: data.description,
    author: data.author,
    date: data.date ? new Date(data.date).toISOString() : undefined,
    tags: Array.isArray(data.tags) ? data.tags : undefined,
    slug,
    path: `/blog/${slug}`,
  }

  return { ...metadata, content, html }
}

export const getAllBlogPosts = async (): Promise<BlogPost[]> => {
  try {
    const files = await readdir(BLOG_DIR)
    const slugs = files
      .filter((file) => file.endsWith('.md'))
      .map((file) => file.replace(/\.md$/, ''))

    const posts = await Promise.all(slugs.map((slug) => parseMarkdown(slug)))

    return posts.sort((a, b) => {
      const dateA = a.date ? new Date(a.date).getTime() : 0
      const dateB = b.date ? new Date(b.date).getTime() : 0
      return dateB - dateA
    })
  } catch (error: unknown) {
    console.error('[blog] Failed to load posts directory', error)
    return []
  }
}

export const getBlogPostBySlug = async (slug: string): Promise<BlogPost | null> => {
  try {
    return await parseMarkdown(slug)
  } catch (error: unknown) {
    console.error(`[blog] Failed to load post: ${slug}`, error)
    return null
  }
}
