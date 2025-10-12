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
        <ThemeToggle dark-label="다크 모드로 전환" light-label="라이트 모드로 전환" />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import ThemeToggle from '~/components/ThemeToggle.vue'
</script>
