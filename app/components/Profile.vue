<template>
  <aside
    class="w-full max-w-sm rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
  >
    <div class="flex flex-col items-center text-center">
      <div class="mb-4 h-24 w-24 overflow-hidden rounded-full border-4 border-primary-200 bg-gradient-to-br from-primary-200/70 to-primary-500/80 p-1">
        <div class="flex h-full w-full items-center justify-center rounded-full bg-white/90 text-3xl font-bold text-primary-600 dark:bg-slate-900/90 dark:text-primary-300">
          CJ
        </div>
      </div>

      <h2 class="text-2xl font-semibold text-slate-900 dark:text-slate-100">Chloe Jang</h2>
      <p class="mt-1 text-sm font-medium text-primary-600 dark:text-primary-300">Front-end Engineer & Technical Writer</p>
      <p class="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        Nuxt와 Vue를 중심으로 웹 경험을 설계하고, 배운 내용을 기록하는 것을 좋아합니다. 정리된 글을 통해 함께 성장해요.
      </p>
    </div>

    <dl class="mt-6 grid grid-cols-2 gap-4 text-sm">
      <div class="rounded-xl bg-slate-100/70 p-4 dark:bg-slate-800/70">
        <dt class="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">작성 글</dt>
        <dd class="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100">24+</dd>
      </div>
      <div class="rounded-xl bg-slate-100/70 p-4 dark:bg-slate-800/70">
        <dt class="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">경력</dt>
        <dd class="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100">5년차</dd>
      </div>
    </dl>

    <div class="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
      <div class="flex items-center gap-3">
        <span aria-hidden="true">📍</span>
        <span>Seoul, South Korea</span>
      </div>
      <div class="flex items-center gap-3">
        <span aria-hidden="true">🗓️</span>
        <span>매주 수요일 업데이트</span>
      </div>
    </div>

    <div class="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm font-medium">
      <NuxtLink
        to="https://github.com/"
        target="_blank"
        rel="noopener"
        class="flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 transition-colors hover:border-primary-500 hover:text-primary-600 dark:border-slate-700 dark:text-slate-200"
      >
        <span aria-hidden="true">🐙</span>
        GitHub
      </NuxtLink>
      <NuxtLink
        to="mailto:hello@example.com"
        class="flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 transition-colors hover:border-primary-500 hover:text-primary-600 dark:border-slate-700 dark:text-slate-200"
      >
        <span aria-hidden="true">✉️</span>
        Contact
      </NuxtLink>
    </div>
  </aside>
</template>

<script setup lang="ts">
</script>
