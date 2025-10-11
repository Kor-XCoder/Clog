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
      <h1 class="text-3xl font-bold text-slate-900 dark:text-slate-50">수상 경력 &amp; 프로젝트</h1>
      <p class="text-base text-slate-600 dark:text-slate-300">
        한눈에 확인할 수 있도록 수상 실적과 대표 프로젝트를 정리했습니다. 아래 데이터만 수정하면 내용을 손쉽게 변경할 수 있어요.
      </p>
    </header>

    <section class="space-y-6">
      <div class="flex items-center justify-between">
        <h2 class="text-2xl font-semibold text-slate-900 dark:text-slate-100">수상 경력</h2>
        <span class="text-xs font-semibold uppercase tracking-widest text-primary-500">업데이트 가능</span>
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
        <span class="text-xs font-semibold uppercase tracking-widest text-primary-500">업데이트 가능</span>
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
          <ul v-if="project.highlights?.length" class="space-y-2 text-sm text-slate-500 dark:text-slate-400">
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
    title: '글로벌 해커톤 최우수상',
    date: '2024.03',
    description: '전 세계 200여 팀이 참가한 글로벌 해커톤에서 실시간 협업 플랫폼을 개발하여 최우수상을 수상했습니다.',
    badge: '🏆',
    tag: 'Team of 4',
  },
  {
    title: 'AI 서비스 아이디어 공모전 우수상',
    date: '2023.11',
    description: '데이터 라벨링 자동화를 주제로 한 AI 서비스 제안서를 발표하여 창의성과 실현 가능성을 인정받았습니다.',
    badge: '✨',
    tag: 'AI',
  },
  {
    title: '교내 캡스톤 디자인 금상',
    date: '2023.06',
    description: 'IoT 센서를 활용한 실내 환경 모니터링 시스템을 구현하여 금상을 수상했습니다.',
    badge: '🥇',
  },
  {
    title: '오픈소스 공헌상',
    date: '2022.12',
    description: '커뮤니티 주도 오픈소스 프로젝트에 기여하여 커뮤니티 운영진으로부터 공로를 인정받았습니다.',
    badge: '🌟',
  },
]

const projects = [
  {
    title: 'Clog 플랫폼 리뉴얼',
    period: '2024.01 - 진행 중',
    description: 'Nuxt 3와 Tailwind CSS 기반으로 블로그 플랫폼을 전면 개편하여 콘텐츠 작성 경험과 성능을 개선했습니다.',
    highlights: [
      'SSG와 ISR을 혼합 적용하여 초기 로딩 속도를 40% 이상 개선',
      'Markdown 기반 콘텐츠 파이프라인 구축 및 자동 배포 워크플로우 설정',
      '다크 모드 지원과 접근성 향상 작업을 진행',
    ],
    badge: '🚀',
    status: 'In progress',
    links: [
      { label: 'GitHub', href: 'https://github.com/Kor-XCoder/clog' },
    ],
  },
  {
    title: '실시간 협업 화상회의 서비스',
    period: '2023.07 - 2023.12',
    description: 'WebRTC와 WebSocket을 사용해 최대 16명이 동시에 화상회의와 화이트보드를 사용할 수 있는 협업 툴을 개발했습니다.',
    highlights: [
      'P2P 연결 상태를 시각화한 대시보드 제공',
      'AI 기반 노이즈 캔슬링 기능을 도입하여 음성 품질 개선',
      'Docker 기반 배포 자동화 파이프라인 구축',
    ],
    badge: '💬',
    status: 'Released',
    links: [
      { label: 'Demo', href: 'https://example.com/demo' },
      { label: 'Case Study', href: 'https://example.com/case-study' },
    ],
  },
  {
    title: '스마트 홈 데이터 허브',
    period: '2022.09 - 2023.02',
    description: '다양한 IoT 기기 데이터를 통합 관리할 수 있는 대시보드를 개발하여 사용자가 기기 상태를 직관적으로 확인할 수 있도록 했습니다.',
    highlights: [
      'MQTT 기반 실시간 데이터 스트리밍 처리',
      '사용자 맞춤형 자동화 시나리오 제공',
      '사용자 행동 데이터 분석 리포트 생성',
    ],
    badge: '🏠',
    status: 'Released',
  },
  {
    title: '머신러닝 모델 서빙 파이프라인',
    period: '2021.12 - 2022.06',
    description: '쿠버네티스와 Kubeflow를 활용해 모델 학습부터 배포까지 자동화한 엔드투엔드 ML 파이프라인을 구축했습니다.',
    highlights: [
      '모델 버저닝 및 롤백 전략 마련',
      'CI/CD 파이프라인과 연동하여 배포 자동화',
      '사용량 기반 오토스케일링 구성',
    ],
    badge: '🤖',
    status: 'Stable',
  },
]
</script>
