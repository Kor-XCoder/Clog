<template>
  <div class="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
    <NavBar />
    <slot />
  </div>
</template>

<script setup lang="ts">
import NavBar from '~/components/NavBar.vue'
</script>
