<script setup lang="ts">
const { data: articles, error } = await useFetch('/api/articles')

// Fails the build or the render, so an outage never publishes an empty list.
if (error.value) throw createError({ statusCode: 500, fatal: true })

useHead({ title: 'Blog' })
</script>

<template>
  <h1>Blog</h1>
  <div v-if="articles?.length" class="grid">
    <ArticleCard v-for="article in articles" :key="article.id" :article="article" />
  </div>
  <p v-else class="lead">No articles are published yet.</p>
</template>
