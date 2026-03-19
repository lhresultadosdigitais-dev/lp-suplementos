// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  future: {
    compatibilityVersion: 4,
  },
  devtools: { enabled: false },
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/fonts',
    '@nuxt/image'
  ],
  fonts: {
    families: [
      { name: 'Sora', provider: 'google' },
      { name: 'Instrument Serif', provider: 'google' },
      { name: 'Fira Code', provider: 'google' }
    ]
  }
})

