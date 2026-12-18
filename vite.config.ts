import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { resolve } from 'node:path'

// BASE_PATH lets the same code deploy to GitHub Pages (/lohri-2027/) and Firebase (/).
const base = process.env.BASE_PATH ?? '/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        festivals: resolve(import.meta.dirname, 'festivals/index.html'),
      },
    },
  },
})
