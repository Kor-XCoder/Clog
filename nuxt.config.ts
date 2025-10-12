// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['@fortawesome/fontawesome-free/css/all.min.css'],
  srcDir: 'app',
  runtimeConfig: {
    public: {
      siteUrl: "https://coder.ac",
    },
  },
  nitro: {
    prerender: {
      routes: ['/blog', '/sitemap.xml', '/robots.txt'],
    }
  }
})
