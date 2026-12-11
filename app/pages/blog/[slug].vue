<script setup lang="ts">
const route = useRoute('blog-slug')
const { data: article, error } = await useFetch(`/api/articles/${route.params.slug}`)

// A slug Croon does not publish answers 404; anything else, such as Croon not
// answering, fails the build or the render.
if (error.value) {
  throw createError({ statusCode: error.value.statusCode === 404 ? 404 : 500, fatal: true })
}

// The `<head>` exactly as Croon computes it from the SEO field: the title
// with the site's suffix, every `<meta>` tag, and a canonical set by hand.
const seo = article.value?.seo.meta

useHead({
  title: seo?.title,
  titleTemplate: '%s',
  meta: seo?.tags,
  link: seo?.links,
})
</script>

<template>
  <article v-if="article" class="article">
    <header>
      <p v-if="article.date" class="meta">
        <time :datetime="article.date">{{ formatDate(article.date) }}</time>
      </p>
      <h1>{{ article.title }}</h1>
      <p v-if="article.excerpt" class="lead">{{ article.excerpt }}</p>
    </header>
    <CroonImage
      v-if="article.cover"
      class="article__cover"
      :asset="article.cover"
      sizes="(min-width: 800px) 760px, 100vw"
      priority
    />
    <!-- Croon cleans HTML fields when they are saved, keeping only the toolbar's elements.
         A Markdown field is not cleaned: render and sanitize it on the site instead. -->
    <div class="prose" v-html="article.body ?? ''" />
    <aside v-if="article.author" class="author">
      <CroonImage
        v-if="article.author.photo"
        class="author__photo"
        :asset="article.author.photo"
        sizes="64px"
      />
      <div>
        <p class="author__name">{{ article.author.name }}</p>
        <p v-if="article.author.bio" class="author__bio">{{ article.author.bio }}</p>
      </div>
    </aside>
  </article>
</template>
