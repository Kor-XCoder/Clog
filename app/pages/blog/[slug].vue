<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useAsyncData, useHead, useRoute, useRuntimeConfig, useSeoMeta } from '#imports'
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
  coverImage?: string
  content: string
}

interface HeadingInfo {
  id: string
  level: number
  title: string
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

const runtimeConfig = useRuntimeConfig()
const siteName = 'CLog'

const siteUrl = computed(() => runtimeConfig.public?.siteUrl?.replace(/\/$/, '') ?? '')

const canonicalUrl = computed(() => {
  if (!siteUrl.value) return ''
  try {
    return new URL(`/blog/${slug.value}`, siteUrl.value).toString()
  } catch (error) {
    console.warn('[blog] Failed to create canonical url', error)
    return ''
  }
})

const socialImage = computed(() => {
  const src = post.value?.coverImage
  if (!src) return ''
  if (/^https?:\/\//i.test(src)) {
    return src
  }

  const base = siteUrl.value
  if (!base) {
    return src
  }

  try {
    const path = src.startsWith('/') ? src : `/${src}`
    return new URL(path, base).toString()
  } catch (error) {
    console.warn('[blog] Failed to resolve social image url', error)
    return src
  }
})

const pageTitle = computed(() =>
  post.value?.title ? `${post.value.title} | ${siteName}` : `${siteName} 블로그`
)

const pageDescription = computed(
  () => post.value?.description ?? post.value?.subtitle ?? ''
)

useSeoMeta(() => ({
  title: pageTitle.value,
  description: pageDescription.value || undefined,
  ogTitle: post.value?.title ?? siteName,
  ogDescription: pageDescription.value || undefined,
  ogType: 'article',
  ogUrl: canonicalUrl.value || undefined,
  ogImage: socialImage.value || undefined,
  ogImageAlt: post.value?.title ?? undefined,
  ogSiteName: siteName,
  twitterCard: socialImage.value ? 'summary_large_image' : 'summary',
  twitterTitle: post.value?.title ?? undefined,
  twitterDescription: pageDescription.value || undefined,
  twitterImage: socialImage.value || undefined,
}))

useHead(() => {
  const meta: Array<{ name?: string; property?: string; content: string }> = []

  if (post.value?.date) {
    meta.push({ property: 'article:published_time', content: post.value.date })
  }

  if (post.value?.tags?.length) {
    post.value.tags.forEach((tag) => {
      meta.push({ property: 'article:tag', content: tag })
    })
  }

  const links = canonicalUrl.value
    ? [{ rel: 'canonical', href: canonicalUrl.value }]
    : []

  return {
    link: links,
    meta,
  }
})

const previewId = 'blog-post-preview'

const previewWrapper = ref<HTMLElement | null>(null)
const headings = ref<HeadingInfo[]>([])
const visibleHeadingIdSet = ref(new Set<string>())
const activeHeadingId = ref<string | null>(null)

const BASE_SCROLL_OFFSET = 16
const INDICATOR_GAP_REM = 0.25
const INDICATOR_OVERLAP_REM = 0.125

let intersectionObserver: IntersectionObserver | null = null

const resetObserver = () => {
  if (intersectionObserver) {
    intersectionObserver.disconnect()
    intersectionObserver = null
  }
}

const normalizeSlug = (text: string) => {
  const base = text
    .trim()
    .toLowerCase()
    .replace(/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')

  return base || 'heading'
}

const createSlugFromText = (text: string, counts: Map<string, number>) => {
  const base = normalizeSlug(text)
  const count = counts.get(base) ?? 0
  counts.set(base, count + 1)
  if (count === 0) {
    return base
  }
  return `${base}-${count}`
}

const getPaddingLeft = (level: number) => {
  const offset = 1 + Math.max(0, level - 1) * 0.75
  return `${offset}rem`
}

const getIndicatorOffset = (level: number) => {
  const offset = Math.max(0, level - 1) * 0.75
  return `${offset}rem`
}

const isHeadingVisible = (id: string) => visibleHeadingIdSet.value.has(id)
const isHeadingActive = (id: string) => activeHeadingId.value === id
const shouldHighlightHeading = (id: string) => isHeadingActive(id) || isHeadingVisible(id)

let scheduledFrame: number | null = null

const updateActiveHeading = () => {
  if (!import.meta.client) return
  const container = previewWrapper.value
  if (!container || headings.value.length === 0) {
    activeHeadingId.value = null
    return
  }

  const scrollOffset = getScrollOffset()
  const scrollPosition = window.scrollY + scrollOffset + 1
  let current: string | null = null

  for (const heading of headings.value) {
    const element = document.getElementById(heading.id)
    if (!element) continue

    const elementTop = window.scrollY + element.getBoundingClientRect().top
    if (elementTop <= scrollPosition) {
      current = heading.id
    } else {
      break
    }
  }

  if (!current && headings.value.length > 0) {
    current = headings.value[0].id
  }

  activeHeadingId.value = current
}

const scheduleActiveHeadingUpdate = () => {
  if (!import.meta.client) return
  if (scheduledFrame !== null) {
    return
  }

  scheduledFrame = window.requestAnimationFrame(() => {
    scheduledFrame = null
    updateActiveHeading()
  })
}

const getScrollOffset = () => {
  if (!import.meta.client) return BASE_SCROLL_OFFSET
  const stickyHeader = document.querySelector<HTMLElement>('header.sticky')
  if (!stickyHeader) {
    return BASE_SCROLL_OFFSET
  }

  const styles = window.getComputedStyle(stickyHeader)
  const marginBottom = parseFloat(styles.marginBottom || '0')
  return stickyHeader.getBoundingClientRect().height + marginBottom + BASE_SCROLL_OFFSET
}

const prefersReducedMotion = () => {
  if (!import.meta.client) return false
  if (!('matchMedia' in window)) {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

const scrollToHeading = (id: string) => {
  if (!import.meta.client) return
  const target = document.getElementById(id)
  if (!target) return

  activeHeadingId.value = id

  const scrollOffset = getScrollOffset()
  const top = Math.max(0, window.scrollY + target.getBoundingClientRect().top - scrollOffset)
  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth'
  window.scrollTo({ top, behavior })

  if (history.replaceState) {
    history.replaceState(null, '', `#${id}`)
  }

  scheduleActiveHeadingUpdate()
}

const getIndicatorStyle = (heading: HeadingInfo, index: number) => {
  const gap = `${INDICATOR_GAP_REM}rem`
  const overlap = `-${INDICATOR_OVERLAP_REM}rem`

  const isVisible = shouldHighlightHeading(heading.id)
  const previousHeading = index > 0 ? headings.value[index - 1] : null
  const nextHeading = index < headings.value.length - 1 ? headings.value[index + 1] : null

  const prevVisible =
    isVisible &&
    previousHeading?.level === heading.level &&
    (previousHeading ? shouldHighlightHeading(previousHeading.id) : false)

  const nextVisible =
    isVisible &&
    nextHeading?.level === heading.level &&
    (nextHeading ? shouldHighlightHeading(nextHeading.id) : false)

  return {
    left: getIndicatorOffset(heading.level),
    top: prevVisible ? overlap : gap,
    bottom: nextVisible ? overlap : gap,
    borderTopLeftRadius: prevVisible ? '0px' : '9999px',
    borderTopRightRadius: prevVisible ? '0px' : '9999px',
    borderBottomLeftRadius: nextVisible ? '0px' : '9999px',
    borderBottomRightRadius: nextVisible ? '0px' : '9999px',
  }
}

const collectHeadings = async () => {
  if (!import.meta.client) return
  await nextTick()
  const container = previewWrapper.value
  if (!container) return

  const slugCounts = new Map<string, number>()
  const nextHeadings: HeadingInfo[] = []
  const observedElements: HTMLElement[] = []

  const scrollOffset = getScrollOffset()

  container.querySelectorAll<HTMLElement>('h1, h2, h3').forEach((element) => {
    const text = element.textContent?.trim()
    if (!text) return

    const level = Number(element.tagName.replace('H', ''))
    if (!Number.isFinite(level)) return

    if (!element.id) {
      element.id = createSlugFromText(text, slugCounts)
    }

    element.style.scrollMarginTop = `${scrollOffset}px`

    nextHeadings.push({
      id: element.id,
      level,
      title: text,
    })
    observedElements.push(element)
  })

  headings.value = nextHeadings
  visibleHeadingIdSet.value = new Set<string>()
  activeHeadingId.value = null

  resetObserver()

  if (observedElements.length === 0) {
    return
  }

  if (!('IntersectionObserver' in window)) {
    headings.value = nextHeadings
    visibleHeadingIdSet.value = new Set(nextHeadings.map((heading) => heading.id))
    requestAnimationFrame(() => {
      updateActiveHeading()
    })
    return
  }

  intersectionObserver = new IntersectionObserver(
    (entries) => {
      const current = new Set(visibleHeadingIdSet.value)
      entries.forEach((entry) => {
        const target = entry.target as HTMLElement
        if (!target.id) return
        const isVisible = entry.isIntersecting && entry.intersectionRatio > 0
        if (isVisible) {
          current.add(target.id)
        } else {
          current.delete(target.id)
        }
      })
      visibleHeadingIdSet.value = current
      scheduleActiveHeadingUpdate()
    },
    {
      root: null,
      threshold: [0, 0.1],
    }
  )

  observedElements.forEach((element) => {
    intersectionObserver?.observe(element)
  })

  requestAnimationFrame(() => {
    const current = new Set<string>()
    observedElements.forEach((element) => {
      const rect = element.getBoundingClientRect()
      const isVisible = rect.top < window.innerHeight && rect.bottom > 0
      if (isVisible) {
        current.add(element.id)
      }
    })
    if (current.size > 0) {
      visibleHeadingIdSet.value = current
    }
    updateActiveHeading()
  })
}

let stopHeadingsWatch: (() => void) | null = null

onMounted(() => {
  if (!import.meta.client) return
  collectHeadings()
  stopHeadingsWatch = watch(
    () => post.value?.content,
    () => {
      collectHeadings()
    }
  )
  window.addEventListener('scroll', scheduleActiveHeadingUpdate, { passive: true })
  window.addEventListener('resize', scheduleActiveHeadingUpdate)
})

onBeforeUnmount(() => {
  resetObserver()
  if (stopHeadingsWatch) {
    stopHeadingsWatch()
    stopHeadingsWatch = null
  }
  if (scheduledFrame !== null) {
    cancelAnimationFrame(scheduledFrame)
    scheduledFrame = null
  }
  if (import.meta.client) {
    window.removeEventListener('scroll', scheduleActiveHeadingUpdate)
    window.removeEventListener('resize', scheduleActiveHeadingUpdate)
  }
})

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
  <main class="bg-white dark:bg-slate-950 dark:bg mx-auto min-h-screen w-full max-w-6xl px-6 py-12 lg:px-8">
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
          <div ref="previewWrapper" class="flex-1">
            <MdPreview
              :id="previewId"
              :editorId="previewId"
              class="bg-white dark:bg-slate-950 prose prose-lg prose-slate max-w-none dark:prose-invert"
              :model-value="post.content"
              :sanitize="sanitizeLinks"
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
              <nav v-if="headings.length > 0" class="mt-3 text-sm">
                <ul class="space-y-0.5">
                  <li v-for="(heading, index) in headings" :key="heading.id">
                    <a
                      :href="`#${heading.id}`"
                      @click.prevent="scrollToHeading(heading.id)"
                      class="group relative block rounded-lg py-1.5 text-left text-slate-600 transition hover:text-primary-600 dark:text-slate-300 dark:hover:text-primary-300"
                      :class="isHeadingActive(heading.id) ? 'font-semibold text-primary-600 dark:text-primary-300' : ''"
                      :style="{ paddingLeft: getPaddingLeft(heading.level) }"
                      :aria-current="isHeadingActive(heading.id) ? 'location' : undefined"
                    >
                      <span
                        aria-hidden="true"
                        class="absolute w-1 rounded-full transition-all duration-300 ease-out group-hover:bg-primary-200/70 group-hover:translate-x-0 group-hover:opacity-100 dark:group-hover:bg-primary-500/40"
                        :class="
                          shouldHighlightHeading(heading.id)
                            ? 'translate-x-0 bg-primary-500 opacity-100'
                            : '-translate-x-2 bg-primary-500/20 opacity-0'
                        "
                        :style="getIndicatorStyle(heading, index)"
                      />
                      <span class="block leading-snug">{{ heading.title }}</span>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </aside>
        </div>
      </ClientOnly>
    </article>

    <p v-else class="text-sm text-slate-600 dark:text-slate-300">게시물을 찾을 수 없습니다.</p>
  </main>
</template>
