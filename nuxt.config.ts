// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@pinia/nuxt', 'vuetify-nuxt-module'],

  css: [
    '@mdi/font/css/materialdesignicons.min.css',
    '~/assets/css/theme.css',
  ],

  ssr: false,

  app: {
    baseURL: '/rick-and-morty/',
  },

  nitro: {
    preset: 'github-pages',
  },

  vuetify: {
    vuetifyOptions: {
      theme: {
        defaultTheme: 'dark',
        themes: {
          dark: {
            colors: {
              background: '#050505',
              surface: '#0e0e0e',
              'surface-bright': '#161616',
              'surface-light': '#1c1c1c',
              'surface-variant': '#1a1228',
              primary: '#3ddc60',
              'primary-darken-1': '#2bb84a',
              secondary: '#8b5cf6',
              'secondary-darken-1': '#7c3aed',
              accent: '#a855f7',
              info: '#6366f1',
              success: '#3ddc60',
              warning: '#c084fc',
              error: '#ef4444',
              'on-background': '#e8e8e8',
              'on-surface': '#e8e8e8',
              'on-primary': '#050505',
              'on-secondary': '#ffffff',
            },
          },
        },
      },
    },
  },

  runtimeConfig: {
    public: {
      apiBase: 'https://rickandmortyapi.com/api',
    },
  },
})
