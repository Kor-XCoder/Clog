<template>
  <main class="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
    <NavBar />

    <div class="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 lg:flex-row lg:items-start">
      <Profile />
      <BlogList />
    </div>
  </main>
</template>

<script setup lang="ts">
import NavBar from '~/components/NavBar.vue'
import Profile from '~/components/Profile.vue'
import BlogList from '~/components/BlogList.vue'
</script>
