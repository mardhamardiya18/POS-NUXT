import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // Enable Pinia for state management
  modules: [
    '@pinia/nuxt'
  ],

  // Configure CSS path for Tailwind CSS v4
  css: [
    '~/assets/css/main.css'
  ],

  // Inject the Tailwind CSS Vite plugin
  vite: {
    plugins: [
      tailwindcss()
    ]
  },

  // Set default app configurations (like page titles, body classes, etc.)
  app: {
    head: {
      title: 'Monolith POS - Premium Point of Sale',
      meta: [
        { name: 'description', content: 'Modern, clean, and responsive Point of Sale application built as a Nuxt 4 full-stack monolith.' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap' }
      ]
    }
  }
})
