<script setup lang="ts">
import { computed } from 'vue'
import { useAsyncData, useRoute } from '#app'
import { MdPreview } from 'md-editor-v3';
import 'md-editor-v3/lib/preview.css';
import { sanitizeLinks } from '~/utils/sanitize';

interface BlogPost {
  title: string
  subtitle?: string
  description?: string
  author?: string
  date?: string
  tags?: string[]
  content: string
}

const route = useRoute()
const slug = computed(() => route.params.slug as string)

const { data: post, pending, error } = await useAsyncData<BlogPost>(
  () => `blog-post-${slug.value}`,
  () => $fetch(`/api/blog/${slug.value}`),
  {
    watch: [slug],
  }
)

const previewId = 'blog-post-preview'
const catalogScrollElement = 'html'

const hasHeadings = computed(() => {
  const content = post.value?.content ?? ''
  return /^(#{1,3})\s+/m.test(content)
})

const formatDate = (value?: string) => {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'short', day: 'numeric' }).format(date)
}
</script>

<template>
  <main class="!bg-white mx-auto min-h-screen w-full max-w-6xl px-6 py-12 lg:px-8">
    <NuxtLink
      to="/"
      class="mb-6 inline-flex items-center gap-2 text-sm font-medium text-primary-600 transition hover:text-primary-500 dark:text-primary-300 dark:hover:text-primary-200"
    >
      <span aria-hidden="true" class="text-base">←</span>
      <span>메인으로 돌아가기</span>
    </NuxtLink>
    <div v-if="pending" class="space-y-4">
      <div class="h-8 w-3/4 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
      <div class="h-4 w-1/2 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
      <div class="h-4 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
    </div>

    <div v-else-if="error" class="rounded-2xl border border-rose-200 bg-rose-50/80 p-6 text-sm text-rose-600 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
      게시글을 불러오는 중 문제가 발생했습니다.
    </div>

    <article v-else-if="post" class="max-w-none">
      <header class="border-b border-slate-200 pb-6 dark:border-slate-800">
        <h1 class="text-4xl font-bold text-slate-900 dark:text-slate-100">{{ post.title }}</h1>
        <p v-if="post.subtitle" class="mt-2 text-lg text-primary-600 dark:text-primary-300">{{ post.subtitle }}</p>
        <div class="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
          <span v-if="post.author">{{ post.author }}</span>
          <span v-if="post.date">{{ formatDate(post.date) }}</span>
          <span v-for="tag in post.tags" :key="tag" class="rounded-full bg-primary-100/70 px-3 py-1 text-xs font-semibold text-primary-600 dark:bg-primary-500/20 dark:text-primary-300">
            #{{ tag }}
          </span>
        </div>
      </header>

      <ClientOnly fallback-tag="div" fallback="">
        <div class="mt-8 flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12 xl:gap-16">
          <div class="flex-1">
            <MdPreview
              :id="previewId"
              :editorId="previewId"
              class="prose prose-lg prose-slate max-w-none dark:prose-invert"
              :model-value="post.content"
              preview-theme="github"
              language="ko-KR"
            />
          </div>
          <aside
            v-if="hasHeadings"
            class="lg:w-64 lg:flex-shrink-0 lg:sticky lg:top-24"
            aria-label="본문 목차"
          >
            <div
              class="max-h-[calc(100vh-6rem)] overflow-auto rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
            >
              <p class="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">목차</p>
              <MdCatalog
                class="mt-3 text-sm"
                :editorId="previewId"
                :scrollElement="catalogScrollElement"
              />
            </div>
          </aside>
        </div>
      </ClientOnly>
    </article>

    <p v-else class="text-sm text-slate-600 dark:text-slate-300">게시물을 찾을 수 없습니다.</p>
  </main>
</template>
