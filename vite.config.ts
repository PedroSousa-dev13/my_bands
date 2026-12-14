import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative base: the site is hosted from a sub-path on GitHub Pages
  // (/my_bands/), so asset URLs must not start with /.
  base: './',
  plugins: [react(), tailwindcss()],
  server: { port: 5367, strictPort: false },
})