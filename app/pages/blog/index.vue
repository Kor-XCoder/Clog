<script setup lang="ts">
import { useAsyncData } from '#app'

interface BlogPostMeta {
  title: string
  subtitle?: string
  description?: string
  author?: string
  date?: string
  path: string
  slug: string
  tags?: string[]
  coverImage?: string
}

const { data: posts, pending, error } = await useAsyncData<BlogPostMeta[]>(
  'blog-posts',
  () => $fetch('/api/blog')
)

const formatDate = (value?: string) => {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'short', day: 'numeric' }).format(date)
}
</script>

<template>
  <main class="mx-auto min-h-screen w-full max-w-4xl px-6 py-12">
    <NuxtLink
      to="/"
      class="inline-flex items-center gap-2 self-start text-sm font-medium text-primary-600 transition hover:text-primary-500 dark:text-primary-300 dark:hover:text-primary-200 mb-[2rem]"
      >
      <span aria-hidden="true" class="text-base">←</span>
      <span>메인으로 돌아가기</span>
    </NuxtLink>
    <header class="space-y-2">
      <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">BLOG</p>
      <h1 class="text-3xl font-bold text-slate-900 dark:text-slate-50">블로그</h1>
    </header>
    <div v-if="pending" class="mt-8 space-y-6">
      <div v-for="index in 4" :key="index" class="animate-pulse rounded-2xl border border-slate-200 bg-white/60 p-6 dark:border-slate-800 dark:bg-slate-900/60">
        <div class="h-6 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
        <div class="mt-3 h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-700" />
        <div class="mt-4 h-4 w-full rounded bg-slate-200 dark:bg-slate-700" />
      </div>
    </div>

    <div v-else-if="error" class="mt-8 rounded-2xl border border-rose-200 bg-rose-50/80 p-6 text-sm text-rose-600 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
      게시글을 불러오는 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요.
    </div>

    <div v-else-if="posts?.length" class="mt-8 space-y-8">
      <article
        v-for="post in posts"
        :key="post.path"
        class="group rounded-2xl border border-slate-200 bg-white/70 p-6 transition hover:border-primary-400 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-primary-500"
      >
        <div class="flex flex-wrap items-center gap-3 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
          <span v-if="post.date">{{ formatDate(post.date) }}</span>
          <span v-if="post.author">{{ post.author }}</span>
        </div>
        <NuxtLink :to="post.path" class="mt-3 block text-2xl font-semibold text-slate-900 transition group-hover:text-primary-600 dark:text-slate-100">
          {{ post.title }}
        </NuxtLink>
        <p v-if="post.subtitle" class="mt-2 text-sm font-medium text-primary-600 dark:text-primary-300">{{ post.subtitle }}</p>
        <p v-if="post.description" class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {{ post.description }}
        </p>
      </article>
    </div>

    <p v-else class="mt-8 text-sm text-slate-600 dark:text-slate-300">게시된 글이 아직 없습니다.</p>
  </main>
</template>
