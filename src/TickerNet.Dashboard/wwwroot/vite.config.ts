import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { dynamicBase } from 'vite-plugin-dynamic-base'

export default defineConfig(({ mode }) => {
  return {
    plugins: [
      vue(),
      vueDevTools({ launchEditor: undefined }),
      dynamicBase({
        // keep a single runtime variable; we'll set it in index.html
        publicPath: 'window.__dynamic_base__',
        transformIndexHtml: true,
      }),
    ],

    // Use dynamic base only in production, normal base in development
    base: mode === 'production' ? '/__dynamic_base__/' : '/',

    // Vuetify 4 stacks overlays (a menu inside a dialog) through one shared module. In dev,
    // Vite can load these from two places and break the stacking, so pre-bundle them together.
    optimizeDeps: {
      include: [
        'vuetify/components/VOverlay',
        'vuetify/components/VDialog',
        'vuetify/components/VMenu',
        'vuetify/components/VSelect',
        'vuetify/components/VTooltip',
      ],
    },

    build: {
      outDir: 'dist',
      assetsDir: 'assets',
    },

    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    }
  }
})