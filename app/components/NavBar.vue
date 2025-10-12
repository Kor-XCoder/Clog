<template>
  <header
    class="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80"
  >
    <div class="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
      <NuxtLink
        to="/"
        class="text-lg font-semibold tracking-tight text-slate-900 transition-colors hover:text-primary-600 dark:text-slate-100"
        aria-label="Clog 홈으로 이동"
      >
        Clog
      </NuxtLink>

      <nav aria-label="주요 페이지" class="hidden items-center gap-6 text-sm font-medium sm:flex">
        <NuxtLink to="/" class="transition-colors hover:text-primary-600" active-class="text-primary-600">
          홈
        </NuxtLink>
        <NuxtLink to="/blog" class="transition-colors hover:text-primary-600" active-class="text-primary-600">
          블로그
        </NuxtLink>
        <NuxtLink to="/achievements" class="transition-colors hover:text-primary-600" active-class="text-primary-600">
          성과
        </NuxtLink>
        <NuxtLink to="/about" class="transition-colors hover:text-primary-600" active-class="text-primary-600">
          소개
        </NuxtLink>
        <NuxtLink to="/contact" class="transition-colors hover:text-primary-600" active-class="text-primary-600">
          연락처
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="rounded-full border border-slate-200 bg-white/70 p-2 text-slate-500 transition hover:bg-white hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-primary-200 dark:focus:ring-offset-slate-900"
          :aria-label="toggleLabel"
          :title="toggleLabel"
          :aria-pressed="isDark ? 'true' : 'false'"
          @click="toggleColorMode"
        >
          <span aria-hidden="true" class="text-lg leading-none">{{ isDark ? '🌙' : '☀️' }}</span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type ColorMode = 'light' | 'dark'

const colorMode = useState<ColorMode>('color-mode', () => 'light')

const isDark = computed(() => colorMode.value === 'dark')
const toggleLabel = computed(() => (isDark.value ? '라이트 모드로 전환' : '다크 모드로 전환'))

const toggleColorMode = () => {
  colorMode.value = isDark.value ? 'light' : 'dark'
}
</script>
