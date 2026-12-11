<script setup lang="ts">
/** Every error page: a missing article, or Croon not answering. */
import type { NuxtError } from '#app'

const { error } = defineProps<{ error: NuxtError }>()
const missing = error.statusCode === 404

useHead({ title: missing ? 'Page not found' : 'This page could not load' })
</script>

<template>
  <NuxtLayout>
    <section class="hero">
      <h1>{{ missing ? 'Page not found' : 'This page could not load' }}</h1>
      <p class="lead">
        <template v-if="missing">
          This page does not exist, or its article is not published.
          <NuxtLink to="/blog">See every article</NuxtLink>.
        </template>
        <template v-else>The content is not available right now.</template>
      </p>
    </section>
  </NuxtLayout>
</template>
