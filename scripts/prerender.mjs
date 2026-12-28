// Writes a ready-made HTML file for every page, plus sitemap.xml and robots.txt.
// Site address: set SITE_URL (e.g. https://www.yourdomain.com). On Vercel the project address is used if it is not set.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { allPaths, getJsonLd, getMeta, render } from '../.ssr/entry-server.js'

const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
const origin = (process.env.SITE_URL || (vercel ? `https://${vercel}` : process.env.VERCEL ? 'https://invisobags-website.vercel.app' : '')).replace(/\/$/, '')
const tpl = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page(path, missing) {
  const m = getMeta(path), url = origin + path
  const head = [`<title>${esc(m.title)}</title>`, `<meta name="description" content="${esc(m.description)}" />`,
    missing ? '<meta name="robots" content="noindex" />' : '',
    `<meta property="og:type" content="website" />`, `<meta property="og:site_name" content="Chirag Enterprise" />`, `<meta property="og:title" content="${esc(m.title)}" />`, `<meta property="og:description" content="${esc(m.description)}" />`, '<meta name="twitter:card" content="summary_large_image" />',
    ...(origin && !missing ? [`<link rel="canonical" href="${url}" />`, `<meta property="og:url" content="${url}" />`, `<meta property="og:image" content="${origin}/share.jpg" />`] : []),
    ...(missing || !origin && path !== '/faq' ? [] : getJsonLd(path, origin).map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`))].filter(Boolean).join('\n    ')
  // function replacers: page text may contain "$"
  return tpl.replace(/<!--head-->[\s\S]*<!--\/head-->/, () => head).replace('<!--app-->', () => render(path))
}
for (const p of allPaths) { const f = p === '/' ? 'dist/index.html' : `dist${p}/index.html`; mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, page(p)) }
writeFileSync('dist/404.html', page('/404', true))
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`)
if (origin) writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allPaths.map((p) => `  <url><loc>${origin}${p}</loc></url>`).join('\n')}\n</urlset>\n`)
rmSync('.ssr', { recursive: true, force: true })
console.log(`Prerendered ${allPaths.length} pages${origin ? ` for ${origin}` : '. Set SITE_URL to add canonical links and a sitemap'}`)
