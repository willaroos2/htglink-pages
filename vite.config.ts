import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served at /htlink/ (dev and preview).
// Two pages in one build: the prototype (index.html) and the style guide (style-guide.html).
export default defineConfig({
  base: '/htlink/',
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      input: {
        app: path.resolve(import.meta.dirname, 'index.html'),
        styleGuide: path.resolve(import.meta.dirname, 'style-guide.html'),
      },
    },
  },
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
})
