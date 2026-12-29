import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { published } from './scripts/posts.mjs'

// virtual:posts        -> list of published articles (no text), used in the browser
// virtual:post-bodies  -> article text, used only when the pages are written at build time
const blog = () => ({
  name: 'blog',
  resolveId: (id) => (id.startsWith('virtual:post') ? '\0' + id : null),
  load(id) {
    if (id === '\0virtual:posts') return `export const posts = ${JSON.stringify(published().map(({ html, ...m }) => m))}`
    if (id === '\0virtual:post-bodies') return `export default ${JSON.stringify(Object.fromEntries(published().map((p) => [p.slug, p.html])))}`
  },
  configureServer(server) {
    server.middlewares.use('/blog-data', (req, res) => { const p = published().find((x) => `/${x.slug}.json` === req.url); res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify({ html: p?.html || '' })) })
  },
})

// `--mode embed` makes a build that runs from any folder (used for the shareable preview).
export default defineConfig(({ mode }) => ({
  plugins: [blog(), react(), tailwindcss()],
  base: mode === 'embed' ? './' : '/',
  build: { outDir: mode === 'embed' ? 'dist-embed' : 'dist' },
}))
