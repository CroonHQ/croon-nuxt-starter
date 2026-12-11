<template>
  <header class="header">
    <NuxtLink class="header__brand" to="/">Croon starter</NuxtLink>
    <nav>
      <NuxtLink to="/blog">Blog</NuxtLink>
    </nav>
  </header>
  <main class="main">
    <slot />
  </main>
  <footer class="footer">
    Content from <a href="https://croon.dev">Croon</a>, a headless CMS for PHP hosting.
  </footer>
</template>
