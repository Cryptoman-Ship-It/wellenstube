import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.png',
        'favicon.svg',
        'icons/apple-touch-icon.png',
        'icons/logo-header.webp',
        'images/mein-vogel.webp',
        'images/futter.webp',
        'images/zaehmen.webp',
        'images/training.webp',
        'images/wissen.webp',
        'images/topics/beschaeftigung.webp',
        'images/topics/clicker.webp',
        'images/topics/eingewoehnung.webp',
        'images/topics/finger.webp',
        'images/topics/gesundheit.webp',
        'images/topics/haltung.webp',
        'images/topics/herkunft.webp',
        'images/topics/hirse.webp',
        'images/topics/koerpersprache.webp',
        'images/topics/sicherheit.webp',
        'images/topics/sprechen.webp',
        'images/topics/tierarzt.webp',
        'images/topics/vertrauen.webp',
      ],
      manifest: {
        name: 'Wellenstube',
        short_name: 'Wellenstube',
        description:
          'Warme, einfache Begleiterin für Wellensittich-Halterinnen und -Halter. Alle Daten bleiben auf dem Gerät.',
        lang: 'de',
        dir: 'ltr',
        start_url: './',
        scope: './',
        id: './',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#FAF8F4',
        theme_color: '#2F5A48',
        categories: ['lifestyle', 'utilities'],
        icons: [
          {
            src: './icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: './icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: './icons/icon-512-maskable.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        cacheId: 'wellenstube-art-v4',
        globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,jpeg,webp,woff,woff2,webmanifest}'],
        navigateFallback: 'index.html',
      },
    }),
  ],
})
