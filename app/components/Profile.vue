<template>
  <aside
    class="w-full max-w-sm rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
  >
    <div class="flex flex-col items-center text-center">
      <div class="mb-4 h-[150px] w-[150px] overflow-hidden rounded-full flex items-center justify-center rounded-full bg-white/90 text-3xl font-bold text-primary-600 dark:bg-slate-900/90 dark:text-primary-300">
        <img :src="profileImg" alt="Profile" class="h-full w-full object-cover" />
      </div>

      <h2 class="text-[2rem] font-semibold text-slate-900 dark:text-slate-100">Ju Seungmin</h2>
      <p class="mt-1 text-[1rem] font-medium text-primary-600 dark:text-primary-300">Full-Stack Developer & AI/ML Engineer</p>
      <p class="mt-4 text-[0.95rem] leading-relaxed text-slate-600 dark:text-slate-300">
        Vue.js와 Go 언어를 주로 사용해<br></br>웹 애플리케이션을 개발하며,<br></br> AI와 머신러닝을 공부하고 있습니다.
      </p>
    </div>

    <!-- <dl class="mt-6 grid grid-cols-2 gap-4 text-sm">
      <div class="rounded-xl bg-slate-100/70 p-4 dark:bg-slate-800/70">
        <dt class="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">작성 글</dt>
        <dd class="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100">24+</dd>
      </div>
      <div class="rounded-xl bg-slate-100/70 p-4 dark:bg-slate-800/70">
        <dt class="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">경력</dt>
        <dd class="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100">5년차</dd>
      </div>
    </dl> -->

    <div class="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
      <div class="flex items-center gap-3">
        <span aria-hidden="true">📨</span>
        <span>coder@coder.ac</span>
      </div>
      <div class="flex items-center gap-3">
        <span aria-hidden="true">🏫</span>
        <span>Korea Digital Media High School</span>
      </div>
      <div class="flex items-center gap-3">
        <span aria-hidden="true">🎉</span>
        <span>2009.11.17</span>
      </div>
    </div>

    <div class="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm font-medium">
      <NuxtLink
        to="https://github.com/Kor-XCoder"
        target="_blank"
        rel="noopener"
        class="flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 transition-colors hover:border-primary-500 hover:text-primary-600 dark:border-slate-700 dark:text-slate-200"
      >
        <img src="https://github.githubassets.com/assets/GitHub-Mark-ea2971cee799.png" alt="GitHub" class="h-5 w-5" />
        GitHub
      </NuxtLink>
      <NuxtLink
        to="mailto:coder@coder.ac"
        class="flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 transition-colors hover:border-primary-500 hover:text-primary-600 dark:border-slate-700 dark:text-slate-200"
      >
        <span aria-hidden="true">📨</span>
        Contact
      </NuxtLink>
    </div>
  </aside>
</template>

<script setup lang="ts">
import profileImg from '~/../assets/coder_profile.png'
</script>
