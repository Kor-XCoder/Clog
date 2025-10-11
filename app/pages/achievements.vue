<template>
  <main
    class="mx-auto flex min-h-[60vh] w-full max-w-5xl flex-col gap-12 px-6 py-16"
  >
    <NuxtLink
      to="/"
      class="inline-flex items-center gap-2 self-start text-sm font-medium text-primary-600 transition hover:text-primary-500 dark:text-primary-300 dark:hover:text-primary-200"
    >
      <span aria-hidden="true" class="text-base">←</span>
      <span>메인으로 돌아가기</span>
    </NuxtLink>

    <header class="space-y-3">
      <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Highlights</p>
      <h1 class="text-3xl font-bold text-slate-900 dark:text-slate-50">수상 실적 &amp; 프로젝트</h1>
      <p class="text-base text-slate-600 dark:text-slate-300">
        수상 실적 및 프로젝트 기록입니다.
      </p>
    </header>

    <section class="space-y-6">
      <div class="flex items-center justify-between">
        <h2 class="text-2xl font-semibold text-slate-900 dark:text-slate-100">수상 실적</h2>
      </div>

      <ul class="grid gap-4 md:grid-cols-2">
        <li
          v-for="award in awards"
          :key="award.title"
          class="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/70 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70"
        >
          <div class="flex items-start gap-3">
            <span
              class="mt-1 inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary-100 text-xl text-primary-600 dark:bg-primary-500/20 dark:text-primary-200"
              aria-hidden="true"
            >
              {{ award.badge }}
            </span>
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <h3 class="text-lg font-semibold text-slate-900 dark:text-slate-100">{{ award.title }}</h3>
                <span
                  v-if="award.tag"
                  class="inline-flex items-center rounded-full bg-primary-50 px-2 py-0.5 text-xs font-semibold text-primary-600 dark:bg-primary-500/10 dark:text-primary-200"
                >
                  {{ award.tag }}
                </span>
              </div>
              <p class="text-sm text-slate-500 dark:text-slate-400">{{ award.date }}</p>
            </div>
          </div>
          <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{{ award.description }}</p>
        </li>
      </ul>
    </section>

    <section class="space-y-6">
      <div class="flex items-center justify-between">
        <h2 class="text-2xl font-semibold text-slate-900 dark:text-slate-100">프로젝트</h2>
      </div>

      <ul class="grid gap-4 md:grid-cols-2">
        <li
          v-for="project in projects"
          :key="project.title"
          class="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/70 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70"
        >
          <div class="flex items-start gap-3">
            <span
              class="mt-1 inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xl text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-200"
              aria-hidden="true"
            >
              {{ project.badge }}
            </span>
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="text-lg font-semibold text-slate-900 dark:text-slate-100">{{ project.title }}</h3>
                <span
                  v-if="project.status"
                  class="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-200"
                >
                  {{ project.status }}
                </span>
              </div>
              <p class="text-sm text-slate-500 dark:text-slate-400">{{ project.period }}</p>
            </div>
          </div>
          <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{{ project.description }}</p>
          <ul v-if="project.highlights?.length" class="space-y-2 text-sm text-slate-700 dark:text-white">
            <li
              v-for="highlight in project.highlights"
              :key="highlight"
              class="flex items-start gap-2"
            >
              <span class="mt-0.5 text-base text-emerald-500">•</span>
              <span>{{ highlight }}</span>
            </li>
          </ul>
          <div v-if="project.links?.length" class="flex flex-wrap gap-3 pt-1">
            <NuxtLink
              v-for="link in project.links"
              :key="link.href"
              :href="link.href"
              class="inline-flex items-center gap-1 text-sm font-medium text-primary-600 transition hover:text-primary-500 dark:text-primary-300 dark:hover:text-primary-200"
              target="_blank"
              rel="noopener"
            >
              <span>{{ link.label }}</span>
              <span aria-hidden="true">↗</span>
            </NuxtLink>
          </div>
        </li>
      </ul>
    </section>
  </main>
</template>

<script setup lang="ts">
const awards = [
  {
    title: 'KOI 2021, 2023 2차대회 동상',
    date: '2021, 2023',
    description: '한국정보올림피아드(KOI) 2021년 초등부, 2023년 중등부 2차 대회에서 각각 동상을 수상했습니다.',
    badge: '🏆',
    // tag: 'Team of 4',
  },
  {
    title: 'NYPC 2022 본선 진출 (Top 16)',
    date: '2022',
    description: '넥슨에서 주최한 NYPC 2022(1214 부문)에 참가하여 예선 16등 안에 들어 본선에 진출했습니다.',
    badge: '✨',
    // tag: 'AI',
  },
]

const projects = [
  {
    title: '디미플랜 : Dimiplan',
    period: '2025.03 - 진행 중',
    description: 'AI 기반 학습 플랫폼으로, Vue.js와 Go를 사용해 개발 중입니다.',
    highlights: [
      'https://dimiplan.com',
      'SSE(Server-Sent Events)를 활용한 실시간 AI 응답 스트리밍 구현',
      '다크 모드 지원과 반응형 디자인 적용',
    ],
    badge: '🚀',
    status: 'In progress',
    links: [
      { label: 'GitHub', href: 'https://github.com/Dimiplan/Dimiplan' },
      { label: 'Website', href: 'https://dimiplan.com' },
    ],
  },
  {
    title: 'Halogen',
    period: '2025.06 - 진행 중',
    description: 'C++에서 사용할 수 있는 인공지능 학습 라이브러리를 개발하고 있습니다.',
    highlights: [
      '고성능 수치 계산을 위한 텐서 연산 라이브러리 구현',
      'CUDA를 활용한 GPU 가속 지원',
      '계산 그래프 구조로 신경망 모델 구성',
    ],
    badge: '🧪',
    status: 'In progress',
    links: [
      { label: 'Github', href: 'https://github.com/My-Life-for-KAIST/Halogen' },
    ],
  },
  {
    title: 'NoMoreDeepfake',
    period: '2025.04',
    description: 'CNN 기반 딥페이크 탐지 모델을 개발하여 이미지 내 딥페이크 여부를 판별하는 웹 애플리케이션을 제작했습니다.',
    highlights: [
      'EfficientNet-B4 아키텍처를 활용한 모델 설계',
      'Torch를 사용한 데이터 전처리 및 증강, 학습',
      'Vue.js과 FastAPI를 사용한 프론트엔드 및 백엔드 개발',
    ],
    badge: '🛡️',
    status: 'Not Available',
    links: [
      { label: 'Github', href: 'https://github.com/Kor-XCoder/NoMoreDeepfake' },
    ],
  },
  
]
</script>
