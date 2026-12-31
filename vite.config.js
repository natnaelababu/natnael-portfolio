import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Cloudflare Pages, Vercel and Netlify all publish this folder.
    outDir: 'dist',
  },
})
