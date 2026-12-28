import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages serves a project site from /<repository-name>/
export default defineConfig({
  base: '/CivicPulse-AI/',
  plugins: [react(), tailwindcss()],
})
