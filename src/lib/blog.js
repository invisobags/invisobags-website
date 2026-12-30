import { posts } from 'virtual:posts'
import { productBySlug } from '../data/products.js'
import { productPhotos } from './photos.js'

export { posts }
export const postBySlug = Object.fromEntries(posts.map((p) => [p.slug, p]))
export const postPhoto = (p) => { const [slug, n] = p.cover.split(':'); return { ...productPhotos(productBySlug[slug])[(n || 1) - 1] } }
export const postDate = (d) => new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(d))
export const postsFor = (category) => posts.filter((p) => p.category === category)

// Article text: supplied by the build when a page is written, read from the page itself on first load,
// and fetched when a visitor moves between articles.
export const bodies = {}
if (typeof document !== 'undefined') { const el = document.getElementById('article'); if (el) bodies[el.dataset.slug] = el.innerHTML }
export async function loadBody(slug) {
  if (import.meta.env.MODE === 'embed') return (await import('virtual:post-bodies')).default[slug]
  if (!bodies[slug]) { const r = await fetch(`/blog-data/${slug}.json`); if (!r.ok) throw new Error('not found'); bodies[slug] = (await r.json()).html }
  return bodies[slug]
}
