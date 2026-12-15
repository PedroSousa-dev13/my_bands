import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // The site is hosted from the /my_bands/ sub-path on GitHub Pages, so asset
  // URLs are rooted there. (A relative './' base loads assets against the
  // current URL and breaks deep links like /my_bands/albums/<slug>.)
  base: '/my_bands/',
  plugins: [react(), tailwindcss()],
  server: { port: 5367, strictPort: false },
})