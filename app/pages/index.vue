<script setup lang="ts">
const [{ data: home, error: homeError }, { data: articles, error: articlesError }] = await Promise.all([
  useFetch('/api/home'),
  useFetch('/api/articles', { query: { limit: 3 } }),
])
const error = homeError.value ?? articlesError.value

// Fails the build or the render, so an outage never publishes an empty page.
if (error) throw createError({ statusCode: 500, fatal: true })
</script>

<template>
  <section class="hero">
    <h1>{{ home?.title ?? 'Croon starter' }}</h1>
    <p v-if="home?.intro" class="lead">{{ home.intro }}</p>
  </section>
  <section>
    <h2 class="section-title">Latest articles</h2>
    <div class="grid">
      <ArticleCard v-for="article in articles" :key="article.id" :article="article" heading="h3" />
    </div>
    <p><NuxtLink class="button" to="/blog">All articles</NuxtLink></p>
  </section>
</template>
