// Writes a ready-made HTML file for every page, plus sitemap.xml and robots.txt.
// Site address: set SITE_URL (e.g. https://www.yourdomain.com). On Vercel the project address is used if it is not set.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { allPaths, bodies, getJsonLd, getMeta, pageImages, posts, render, site } from '../.ssr/entry-server.js'

const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
const origin = (process.env.SITE_URL || (vercel ? `https://${vercel}` : process.env.VERCEL ? 'https://invisobags-website.vercel.app' : '')).replace(/\/$/, '')
const assets = readdirSync('dist/assets'), asset = (re) => '/assets/' + assets.find((f) => re.test(f))
// The heading font is needed at once on every page; the hero photo on the homepage only.
const font = asset(/^ibm-plex-sans-latin-wght-normal.*woff2$/)
const tpl = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page(path, missing) {
  const m = getMeta(path), url = origin + path
  const shareSlug = m.product?.slug || m.post?.cover.split(':')[0], own = shareSlug && existsSync(`dist/share/${shareSlug}.jpg`)
  const pic = own ? `/share/${shareSlug}.jpg` : '/share.jpg', size = own ? [800, 800] : [1200, 630]
  const head = [`<title>${esc(m.title)}</title>`, `<meta name="description" content="${esc(m.description)}" />`,
    missing ? '<meta name="robots" content="noindex" />' : '<meta name="robots" content="max-image-preview:large" />',
    path === '/' && site.googleVerification ? `<meta name="google-site-verification" content="${esc(site.googleVerification)}" />` : '',
    `<link rel="preload" as="font" type="font/woff2" href="${font}" crossorigin />`,
    path === '/' ? `<link rel="preload" as="image" fetchpriority="high" imagesrcset="${asset(/^custom-jute-and-cotton-bags-800-/)} 800w, ${pageImages('/')[0]} 1700w" imagesizes="(min-width: 1024px) 51vw, 100vw" />` : '',
    '<meta property="og:locale" content="en_IN" />',
    `<meta property="og:type" content="${m.post ? 'article' : 'website'}" />`, m.post ? `<meta property="article:published_time" content="${m.post.date}" />` : '', '<link rel="alternate" type="application/rss+xml" title="Inviso Bags and Packaging blog" href="/rss.xml" />', `<meta property="og:site_name" content="Inviso Bags and Packaging" />`, `<meta property="og:title" content="${esc(m.title)}" />`, `<meta property="og:description" content="${esc(m.description)}" />`, '<meta name="twitter:card" content="summary_large_image" />',
    ...(origin && !missing ? [`<link rel="canonical" href="${url}" />`, `<meta property="og:url" content="${url}" />`, `<meta property="og:image" content="${origin}${pic}" />`, `<meta property="og:image:width" content="${size[0]}" />`, `<meta property="og:image:height" content="${size[1]}" />`, `<meta property="og:image:alt" content="${esc(m.product ? m.product.name : 'Custom jute and cotton bags by Inviso Bags and Packaging')}" />`] : []),
    ...(missing || !origin && path !== '/faq' ? [] : getJsonLd(path, origin).map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`))].filter(Boolean).join('\n    ')
  // function replacers: page text may contain "$"
  return tpl.replace(/<!--head-->[\s\S]*<!--\/head-->/, () => head).replace('<!--app-->', () => render(path))
}
for (const p of allPaths) { const f = p === '/' ? 'dist/index.html' : `dist${p}/index.html`; mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, page(p)) }
mkdirSync('dist/blog-data', { recursive: true })
for (const p of posts) writeFileSync(`dist/blog-data/${p.slug}.json`, JSON.stringify({ html: bodies[p.slug] }))
const lastmod = (path) => { const d = path === '/blog' ? posts[0]?.date : path.startsWith('/blog/') && posts.find((p) => path.endsWith('/' + p.slug))?.date; return d ? `<lastmod>${d}</lastmod>` : '' }
if (origin) writeFileSync('dist/rss.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Inviso Bags and Packaging blog</title><link>${origin}/blog</link><description>Guides for businesses buying customised bags</description>${posts.map((p) => `<item><title>${esc(p.title)}</title><link>${origin}/blog/${p.slug}</link><guid>${origin}/blog/${p.slug}</guid><pubDate>${new Date(p.date + 'T09:00:00+05:30').toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`).join('')}</channel></rss>\n`)
writeFileSync('dist/404.html', page('/404', true))
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`)
if (origin) writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${allPaths.map((p) => `  <url><loc>${origin}${p}</loc>${lastmod(p)}${pageImages(p).map((x) => `<image:image><image:loc>${origin}${x}</image:loc></image:image>`).join('')}</url>`).join('\n')}\n</urlset>\n`)
rmSync('.ssr', { recursive: true, force: true })
console.log(`Prerendered ${allPaths.length} pages${origin ? ` for ${origin}` : '. Set SITE_URL to add canonical links and a sitemap'}`)
