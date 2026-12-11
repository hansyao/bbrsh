import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Static build: relative base so the dist folder can be dropped into any
// sub-directory of an existing web server without rewriting asset paths.
export default defineConfig({
  base: './',
  plugins: [vue()],
  server: {
    port: 5173,
    host: true,
    open: false
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    cssCodeSplit: false
  }
})
