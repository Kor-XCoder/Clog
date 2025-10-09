<template>
  <main class="min-h-screen bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
    <NavBar />
    <div class="flex items-center justify-between">
      <Profile />
      <BlogList />
    </div>
  </main>
</template>

<script setup>
import NavBar from '~/components/NavBar.vue'
import Profile from '~/components/Profile.vue'
import BlogList from '~/components/BlogList.vue'
</script>

