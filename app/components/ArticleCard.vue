<script setup lang="ts">
/** An article in a list: its cover, date, author, title, and excerpt. */
import type { Article } from '#shared/article'

const { article, heading = 'h2' } = defineProps<{
  article: Article
  /** The title's heading level, one below the list's own heading. */
  heading?: 'h2' | 'h3'
}>()
</script>

<template>
  <article class="card">
    <NuxtLink class="card__link" :to="`/blog/${article.slug}`">
      <CroonImage
        v-if="article.cover"
        class="card__image"
        :asset="article.cover"
        sizes="(min-width: 900px) 33vw, 100vw"
      />
      <p class="meta">
        <time v-if="article.date" :datetime="article.date">{{ formatDate(article.date) }}</time>
        <span v-if="article.author?.name"> · {{ article.author.name }}</span>
      </p>
      <component :is="heading" class="card__title">{{ article.title }}</component>
      <p v-if="article.excerpt" class="card__excerpt">{{ article.excerpt }}</p>
    </NuxtLink>
  </article>
</template>
