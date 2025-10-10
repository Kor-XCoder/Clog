<template>
  <main class="mx-auto flex min-h-[60vh] w-full max-w-4xl flex-col gap-8 px-6 py-16">
    <NuxtLink
      to="/"
      class="inline-flex items-center gap-2 self-start text-sm font-medium text-primary-600 transition hover:text-primary-500 dark:text-primary-300 dark:hover:text-primary-200"
      >
      <span aria-hidden="true" class="text-base">←</span>
      <span>메인으로 돌아가기</span>
    </NuxtLink>
    <header class="space-y-2">
      <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Contact</p>
      <h1 class="text-3xl font-bold text-slate-900 dark:text-slate-50">연락하기</h1>
      <p class="text-base text-slate-600 dark:text-slate-300">
        함께 협업하고 싶거나 궁금한 점이 있다면 아래 채널을 통해 편하게 연락 주세요.
      </p>
    </header>

    <section class="space-y-4 rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
      <h2 class="text-xl font-semibold text-slate-900 dark:text-slate-100">이메일</h2>
      <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <a href="mailto:hello@example.com" class="font-medium text-primary-600 hover:underline dark:text-primary-400">
          hello@example.com
        </a>
      </p>
    </section>

    <section class="space-y-4 rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
      <h2 class="text-xl font-semibold text-slate-900 dark:text-slate-100">소셜</h2>
      <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-300">
        <li>
          <a href="https://github.com/your-handle" target="_blank" rel="noopener" class="font-medium text-primary-600 hover:underline dark:text-primary-400">
            GitHub
          </a>
        </li>
        <li>
          <a href="https://twitter.com/your-handle" target="_blank" rel="noopener" class="font-medium text-primary-600 hover:underline dark:text-primary-400">
            Twitter / X
          </a>
        </li>
      </ul>
    </section>
  </main>
</template>
