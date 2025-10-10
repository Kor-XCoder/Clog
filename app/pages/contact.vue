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
      <div class="flex justify-start items-center">
        <span class="text-[1.2rem] mr-[0.5rem]">📨</span>
        <span class="text-[1.2rem] font-[600]">이메일</span>
      </div>
      <p class="text-[1rem] leading-relaxed text-slate-600 dark:text-slate-300">
        <a href="mailto:coder@coder.ac" class="font-medium text-primary-600 hover:underline dark:text-primary-400">
          coder@coder.ac
        </a>
      </p>
    </section>

    <section class="space-y-4 rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
      <div class="flex justify-start items-center">
        <span class="text-[1.2rem] mr-[0.5rem]">👤</span>
        <span class="text-[1.2rem] font-[600]">소셜 미디어</span>
      </div>
      <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-300">
        <li class="flex items-center gap-3">
          <img src="https://github.githubassets.com/assets/GitHub-Mark-ea2971cee799.png" alt="GitHub" class="h-8 w-8" />
          <a href="https://github.com/Kor-XCoder" target="_blank" rel="noopener" class="font-medium text-primary-600 hover:underline dark:text-primary-400 text-[1.1rem]">
            GitHub
          </a>
        </li>
        <li class="flex items-center gap-3">
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Instagram_logo_2022.svg/2048px-Instagram_logo_2022.svg.png" alt="Instagram" class="h-8 w-8 " />
          <a href="https://www.instagram.com/code.r_/" target="_blank" rel="noopener" class="font-medium text-primary-600 hover:underline dark:text-primary-400 text-[1.1rem]">
            Instagram
          </a>
        </li>
      </ul>
    </section>
  </main>
</template>
