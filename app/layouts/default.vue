<template>
  <div class="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
    <NavBar />
    <slot />
  </div>
</template>

<script setup lang="ts">
import NavBar from '~/components/NavBar.vue'

useHead({
  bodyAttrs: {
    class: 'bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100'
  }
})
</script>
