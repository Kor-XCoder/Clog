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
      <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">About</p>
      <h1 class="text-3xl font-bold text-slate-900 dark:text-slate-50">클로그 소개</h1>
      <p class="text-base text-slate-600 dark:text-slate-300">
        Clog은 개발과 디자인에 관한 생각을 기록하는 개인 블로그입니다. 배운 것과
        시도한 것들을 공유하며 더 나은 창작을 함께 고민하고자 합니다.
      </p>
    </header>

    <section class="space-y-4 rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
      <h2 class="text-xl font-semibold text-slate-900 dark:text-slate-100">무엇을 다루나요?</h2>
      <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        프런트엔드 개발 경험과 UI/UX 디자인에 대한 통찰을 중심으로, 생산성 도구와
        창작 과정에서 느낀 점을 정리합니다. 독자 여러분에게 도움이 되는 실용적인
        팁과 튜토리얼을 제공하기 위해 노력하고 있습니다.
      </p>
    </section>

    <section class="space-y-4 rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
      <h2 class="text-xl font-semibold text-slate-900 dark:text-slate-100">함께 성장해요</h2>
      <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        언제든지 의견이나 제안을 전해 주세요. 여러분의 피드백은 더 좋은 콘텐츠를
        만드는 데 큰 힘이 됩니다.
      </p>
    </section>
  </main>
</template>
