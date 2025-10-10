<script setup>
import { useAsyncData } from '#app'
import { queryContent } from '#content'

// /blog 디렉터리에 있는 글만 조회합니다.
const { data: posts } = await useAsyncData('blog-posts', () =>
  queryContent('/blog')
    .only(['title', 'subtitle', 'author', 'description', 'path', 'date'])
    .sort({ date: -1 })
    .find()
)
</script>

<template>
  <main class="max-w-3xl mx-auto py-10">
    <h1 class="text-3xl font-bold mb-6">Blog</h1>
    <div v-if="posts && posts.length" class="space-y-8">
      <div v-for="post in posts" :key="post.path" class="border-b pb-4">
        <NuxtLink :to="post.path" class="text-2xl font-semibold text-blue-600 hover:underline">
          {{ post.title }}
        </NuxtLink>
        <p class="text-lg text-gray-500" v-if="post.subtitle">{{ post.subtitle }}</p>
        <p class="text-sm text-gray-400 italic" v-if="post.author">By {{ post.author }}</p>
        <p class="text-sm text-gray-600" v-if="post.description">{{ post.description }}</p>
      </div>
    </div>
    <p v-else>게시물이 없습니다.</p>
  </main>
</template>