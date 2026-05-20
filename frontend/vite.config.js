import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        // Inclui os PNGs (logo/ícones) no precache versionado do Workbox.
        // Assim, cada troca de logo gera uma nova revisão -> novo service worker
        // -> a logo atualiza sozinha no desktop (F5) e no celular, sem Ctrl+F5.
        globPatterns: ['**/*.{js,css,html,ico,svg,png}'],
        navigateFallback: '/index.html',
        runtimeCaching: [
          {
            urlPattern: /^\/api\//,
            handler: 'NetworkOnly',
          },
        ],
      },
      manifest: {
        name: 'ZQCuidadoras',
        short_name: 'ZQCuidadoras',
        start_url: '/',
        scope: '/',
        theme_color: '#181d27',
        background_color: '#0f1117',
        display: 'standalone',
        icons: [
          { src: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
    }),
  ],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
