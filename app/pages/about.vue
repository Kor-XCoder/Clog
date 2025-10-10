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
        Clog은 개발에 대한 생각과 시도를 기록하는 개인 블로그입니다. <br/> 알아낸 것과 배운 것을 공유하며, 함께 성장해 나가고자 합니다.
      </p>
    </header>

    <section class="space-y-4 rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
      <h2 class="text-[1.5rem] font-semibold text-slate-900 dark:text-slate-100">무엇을 다루나요?</h2>
      <p class="text-[1rem] leading-relaxed text-slate-600 dark:text-slate-300">
        프론트엔드와 백엔드 개발부터, 인공지능, 보안까지 컴퓨터와 관련된 다양한 주제를 다룹니다.<br/>가끔 일상과 취미에 관한 글도 포스팅할 수 있습니다.
      </p>
    </section>

    <section class="space-y-4 rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
      <h2 class="text-[1.5rem] font-semibold text-slate-900 dark:text-slate-100">피드백</h2>
      <p class="text-[1rem] leading-relaxed text-slate-600 dark:text-slate-300">
        클로그는 댓글 기능을 아직 구현하지 않았습니다.<br/>대신 궁금한 점이나 의견이 있다면 언제든지 <a href="https://github.com/Kor-XCoder/clog/issues" class="underline text-blue-500" target="_blank" rel="noopener noreferrer">깃허브 이슈</a>에 남겨주세요!
      </p>
    </section>
  </main>
</template>
