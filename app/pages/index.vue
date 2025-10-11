<template>
  <main class="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 lg:flex-row lg:items-start">
    <Profile />
    <BlogList />
  </main>
</template>

<script setup lang="ts">
import Profile from '~/components/Profile.vue'
import BlogList from '~/components/BlogList.vue'
</script>
