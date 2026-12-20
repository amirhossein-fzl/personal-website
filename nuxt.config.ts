import tailwindcss from "@tailwindcss/vite";
import path from 'path'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxtjs/mcp-toolkit', '@pinia/nuxt', '@nuxtjs/i18n', '@nuxt/test-utils/module', '@nuxt/eslint', '@nuxt/icon/module', '@nuxt/fonts'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover',
      link: [
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'icon', type: 'image/x-icon', sizes: '16x16', href: '/favicon.ico' },
        { rel: 'shortcut icon', type: 'image/x-icon', sizes: '16x16', href: '/favicon.ico' },
        { rel: 'alternate', hreflang: 'en', href: `${process.env.APP_URL}/en` },
        { rel: 'alternate', hreflang: 'en-US', href: `${process.env.APP_URL}/en` },
        { rel: 'alternate', hreflang: 'fa', href: `${process.env.APP_URL}/fa` },
        { rel: 'alternate', hreflang: 'fa-IR', href: `${process.env.APP_URL}/fa` },
      ],
    },
  },
  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.API_BASE_URL ? `${process.env.API_BASE_URL}/api/v1` : '/api',
    },
  },
  css: ['@@/assets/css/main.css'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  i18n: {
    strategy: 'prefix',
    restructureDir: '.',
    langDir: 'locales',
    locales: [
      { code: 'en', name: 'English', file: 'en.json', language: 'en-US' },
      { code: 'fa', name: 'Persian', file: 'fa.json', language: 'fa-IR' },
    ],
    defaultLocale: 'en',
  },
  fonts: {
    families: [
      { name: 'Bricolage Grotesque', provider: 'google', global: true },
      { name: 'Geist', provider: 'google', global: true },
      { name: 'Geist Mono', provider: 'google', global: true },
      { name: 'Arad', provider: 'local', src: '/fonts/AradNL-ExtraBold.woff2', global: true },
      { name: 'IRANSansX', provider: 'local', global: true },
    ],
  },
  alias: {
    '@utils': path.resolve(__dirname, './utils'),
    '@stores': path.resolve(__dirname, './stores'),
  },
})
