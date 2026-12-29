import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Browsers refuse to load ES modules from file://, so the build is emitted as one
 * classic deferred script. dist/index.html then opens by double-click and also
 * works on any static host without server configuration.
 */
const classicScript = (): Plugin => ({
  name: 'classic-script',
  apply: 'build',
  enforce: 'post',
  transformIndexHtml: (html) =>
    html
      .replace(/<script type="module" crossorigin/g, '<script defer')
      .replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"'),
})

export default defineConfig(({ mode }) => ({
  // VITE_CLEAN_URLS=true switches to /doctors style addresses. See README.md.
  base: loadEnv(mode, '.', 'VITE_').VITE_CLEAN_URLS === 'true' ? '/' : './',
  plugins: [react(), tailwindcss(), classicScript()],
  build: {
    modulePreload: false,
    cssCodeSplit: false,
    chunkSizeWarningLimit: 900,
    rolldownOptions: { output: { format: 'iife' as const } },
  },
}))
