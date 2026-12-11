// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/global.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'description', content: 'A Nuxt site whose content comes from Croon.' }],
    },
  },
  // Keys outside `public` stay on the server: the token never reaches browsers.
  runtimeConfig: {
    croonUrl: process.env.CROON_URL,
    croonContentToken: process.env.CROON_CONTENT_TOKEN,
  },
  modules: [
    // Stops `nuxt dev` and `nuxt generate` early, naming what is missing.
    // Not `nuxt prepare`, which runs on install, before `.env` exists.
    (_, nuxt) => {
      if (nuxt.options._prepare) return

      nuxt.hook('build:before', () => {
        const missing = ['CROON_URL', 'CROON_CONTENT_TOKEN'].filter((name) => !process.env[name])

        if (missing.length) throw new Error(`Set ${missing.join(' and ')}: see .env.example`)
      })
    },
  ],
  // `nuxt generate` starts at the home page and follows every link.
  nitro: {
    prerender: { crawlLinks: true, routes: ['/', '/blog'] },
  },
})
