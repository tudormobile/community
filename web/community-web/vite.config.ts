import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? '/community/',
  plugins: [
    vue(),
    vueDevTools(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        "name": "Community App",
        "short_name": "Community",
        "start_url": "/",
        "scope": "/",
        "display": "standalone",
        "background_color": "#edfdf5",
        "theme_color": "#122950",
        "icons": [
          {
            "src": "/app_icon_58.png",
            "sizes": "58x58",
            "type": "image/png"
          },
          {
            "src": "/app_icon_152.png",
            "sizes": "152x152",
            "type": "image/png"
          },
          {
            "src": "/app_icon_167.png",
            "sizes": "167x167",
            "type": "image/png"
          },
          {
            "src": "/app_icon_180.png",
            "sizes": "180x180",
            "type": "image/png"
          }
        ]
      }
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
