import { defineNuxtConfig } from 'nuxt/config'
import { requests as mockRequests } from './shared/data'

// GitHub Pages hosts a project repo under /<repo-name>/; a user/org pages
// repo is served from the root. Override per environment via NUXT_APP_BASE_URL.
const baseURL = process.env.NUXT_APP_BASE_URL || '/'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    baseURL,
    head: {
      htmlAttrs: { lang: 'ru' },
      title: 'WorkFlow — сервисные заявки',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'WorkFlow — поддержка, в которой ничего не теряется' }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },
  css: ['~/assets/css/tokens.css', '~/assets/css/base.css'],
  typescript: { strict: true },
  components: [{ path: '~/components', pathPrefix: false }],
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [
        '/',
        '/login',
        '/dashboard',
        '/requests',
        '/profile',
        ...mockRequests.map((r) => `/requests/${r.id}`)
      ]
    }
  },
  modules: []
})