<script setup>
import { ContentDoc, ContentRenderer } from '#components'
</script>

<template>
  <div class="max-w-3xl mx-auto py-10">
    <ContentDoc>
      <template #default="{ doc }">
        <h1 class="text-3xl font-bold mb-2">{{ doc.title }}</h1>
        <p class="text-lg text-gray-500 mb-1" v-if="doc.subtitle">{{ doc.subtitle }}</p>
        <p class="text-sm text-gray-400 italic mb-4" v-if="doc.author">By {{ doc.author }}</p>
        <ContentRenderer :value="doc" />
      </template>
    </ContentDoc>
  </div>
</template>