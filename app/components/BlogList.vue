<template>
  <section class="w-full rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
    <header class="flex flex-col gap-2 border-b border-slate-200 pb-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-2xl font-semibold text-slate-900 dark:text-slate-100">최신 블로그 글</h2>
      </div>
      <NuxtLink
        to="/blog"
        class="inline-flex items-center justify-center rounded-full bg-primary-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-500"
      >
        전체 글 보기
      </NuxtLink>
    </header>

    <div v-if="pending" class="mt-6 space-y-4">
      <div v-for="index in 3" :key="index" class="animate-pulse rounded-xl border border-slate-200 bg-slate-100/80 p-4 dark:border-slate-800 dark:bg-slate-800/60">
        <div class="h-5 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
        <div class="mt-3 h-4 w-full rounded bg-slate-200 dark:bg-slate-700" />
        <div class="mt-2 h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-700" />
      </div>
    </div>

    <div
      v-else-if="hasError"
      class="mt-6 rounded-xl border border-rose-200 bg-rose-50/80 p-4 text-sm text-rose-600 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
    >
      블로그 글을 불러오는 중 오류가 발생했어요. 잠시 후 다시 시도해주세요.
    </div>

    <div v-else-if="posts?.length" class="mt-6 space-y-4">
      <article
        v-for="post in posts"
        :key="post.path"
        class="group flex flex-col gap-3 rounded-xl border border-slate-200 bg-white/60 p-5 transition hover:border-primary-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-primary-500"
      >
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
          <span v-if="post.date">{{ formatDate(post.date) }}</span>
          <div class="flex flex-wrap gap-2" v-if="post.tags?.length">
            <span
              v-for="tag in post.tags"
              :key="tag"
              class="rounded-full bg-primary-100/70 px-3 py-1 text-[0.7rem] font-semibold text-primary-600 dark:bg-primary-500/20 dark:text-primary-300"
            >
              #{{ tag }}
            </span>
          </div>
        </div>

        <NuxtLink :to="post.path" class="text-xl font-semibold text-slate-900 transition group-hover:text-primary-600 dark:text-slate-100">
          {{ post.title }}
        </NuxtLink>

        <p v-if="post.subtitle" class="text-sm font-medium text-primary-600 dark:text-primary-300">{{ post.subtitle }}</p>
        <p v-if="post.description" class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {{ post.description }}
        </p>

        <div v-if="post.author" class="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span aria-hidden="true">✍️</span>
          <span>{{ post.author }}</span>
        </div>
      </article>
    </div>

    <p v-else class="mt-6 rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
      아직 게시된 글이 없습니다. 곧 새로운 글이 올라올 예정이에요!
    </p>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

type BlogPost = {
  title: string
  subtitle?: string
  description?: string
  author?: string
  date?: string
  path: string
  tags?: string[]
}

const posts = useState<BlogPost[]>('home-blog-posts', () => [])
const loadError = useState<boolean>('home-blog-posts-error', () => false)
const pending = ref(!posts.value.length && !loadError.value)

if (process.server && !posts.value.length && !loadError.value) {
  try {
    const { getAllBlogPosts } = await import('~~/server/utils/blog')
    const allPosts = await getAllBlogPosts()
    posts.value = allPosts.slice(0, 4).map(({ content: _content, ...meta }) => meta)
    loadError.value = false
  } catch (error) {
    console.error('[home] failed to load latest blog posts', error)
    loadError.value = true
  } finally {
    pending.value = false
  }
} else {
  pending.value = false
}

const hasError = computed(() => !posts.value.length && loadError.value)

const hasError = computed(() => !posts.value?.length && Boolean(error.value))

const formatDate = (value?: string) => {
  if (!value) return ''

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)
}
</script>
