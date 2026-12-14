// GitHub Pages serves 404.html for unknown paths. Copying the built index.html
// there turns every deep link (/albums/slug) into a working SPA load instead
// of GitHub's 404 page.
import { copyFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../dist', import.meta.url))
copyFileSync(`${dist}/index.html`, `${dist}/404.html`)