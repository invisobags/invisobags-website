import { categories, categoryBySlug } from '../data/categories.js'
import { guides } from '../data/guides.js'
import { inCategory, products, productBySlug, productPath } from '../data/products.js'
import { faqs } from '../data/faqs.js'
import { site } from '../data/site.js'
import { postBySlug, postPhoto, posts } from './blog.js'
import { productPhotos, sitePhoto } from './photos.js'

const pages = {
  '/': ['Custom Jute, Cotton & Non-Woven Bags, Mumbai | Inviso Bags', 'Customised non-woven, cotton and jute bags, pouches and suit covers from Inviso Bags and Packaging, Mumbai. Pan-India delivery and export orders.'],
  '/products': ['Our Products: Custom Printed Bags | Inviso Bags', `Browse ${products.length} styles across non-woven bags, cotton totes, jute bags, drawstring bags, pouches and suit covers. Filter by category and enquire on WhatsApp.`],
  '/about': ['About Us: Bag Company in Mumbai | Inviso Bags and Packaging', 'Inviso Bags and Packaging in Mumbai specialises in eco-friendly bags and customised packaging in non-woven, cotton and jute. Founded in 2018 by Darshan Shah.'],
  '/founder': ['Darshan Shah, Founder | Inviso Bags and Packaging', 'Darshan Shah is the founder of Inviso Bags and Packaging, with 17 years in the packaging business. Read about his approach to customised bags and packaging.'],
  '/gallery': ['Bag Photo Gallery: Jute, Cotton, Non-Woven | Inviso Bags', 'See the Inviso Bags and Packaging range: non-woven, metallic, cake and thermal bags, cotton totes, jute bags, drawstring bags, pouches and suit covers.'],
  '/contact': ['Get a Custom Bag Quote in Mumbai | Inviso Bags', 'Get a quote for customised bags and packaging from Mumbai, with pan-India delivery and export orders. Call or WhatsApp +91 95951 44495.'],
  '/blog': ['Bag & Packaging Guides for Businesses | Inviso Bags', 'Guides for businesses buying customised bags: fabric weights, sizes, printing methods, gifting, food delivery and ordering, from Inviso Bags and Packaging in Mumbai.'],
  '/sitemap': ['Sitemap | Inviso Bags and Packaging', 'All pages on the Inviso Bags and Packaging website: every bag category and product, plus company, gallery, FAQ and contact pages.'],
  '/faq': ['Custom Bag FAQs: Printing, Sizes, MOQ | Inviso Bags', 'Answers on logo printing, sizes, minimum order quantities, pan-India delivery, export orders and quotations for customised bags from Inviso Bags and Packaging.'],
}

export const allPaths = [...Object.keys(pages), ...categories.map((c) => `/products/${c.slug}`), ...products.map(productPath), ...posts.map((p) => `/blog/${p.slug}`)]

export function getMeta(path) {
  const p = path.length > 1 ? path.replace(/\/$/, '') : path
  if (pages[p]) return { title: pages[p][0], description: pages[p][1] }
  const post = p.startsWith('/blog/') && postBySlug[p.slice(6)]
  if (post) return { title: `${post.title}${post.title.length <= 50 ? ' | Inviso Bags' : ''}`, description: post.description, post }
  const [, , cat, prod] = p.split('/')
  const product = prod && productBySlug[prod]
  if (p.startsWith('/products/') && product?.category === cat) {
    // Longest wording that still fits a search result
    const fit = (list, max) => list.find((x) => x.length <= max) || list.at(-1)
    const n = product.name, custom = /custom|personal|printed/i.test(n) ? '' : 'Custom '
    const sp = product.specs, facts = [sp.gsm && `${sp.gsm}.`, sp.sizes?.length > 1 && !product.short.includes('sizes') && `${sp.sizes.length} sizes.`, sp.moq && `MOQ ${sp.moq}.`].filter(Boolean).join(' ')
    const uses = `For ${product.uses.slice(0, 2).join(', ').toLowerCase()}.`
    return {
      product,
      title: product.seoTitle || fit([`${custom}${n} with Logo Printing | Inviso Bags`, `${custom}${n} | Inviso Bags`, `${n} | Inviso Bags`], 65),
      description: fit([`${product.short} ${facts} ${uses} Custom branding, enquire on WhatsApp.`, `${product.short} ${facts} Custom branding, enquire on WhatsApp.`, `${product.short} ${facts} Custom branding.`, `${product.short} ${facts}`].map((x) => x.replace(/\s+/g, ' ').trim()), 158),
    }
  }
  if (p.startsWith('/products/') && !prod && categoryBySlug[cat]) return { title: categoryBySlug[cat].seoTitle, description: categoryBySlug[cat].seoDescription }
  return { title: 'Page not found | Inviso Bags', description: 'This page could not be found.', missing: true }
}

// Photos on each page, for the image sitemap
export const pageImages = (path) => {
  const [, root, cat, prod] = path.split('/')
  if (root === 'products' && prod) return productPhotos(productBySlug[prod]).map((x) => x.src)
  if (root === 'products' && cat) return inCategory(cat).map((p) => productPhotos(p)[0]?.src).filter(Boolean)
  if (root === 'blog' && cat) return [postPhoto(postBySlug[cat]).src]
  if (path === '/founder') return [sitePhoto('darshan-shah-founder')]
  return path === '/' ? [sitePhoto('custom-jute-and-cotton-bags')] : []
}

// Structured data for search engines, written into each page at build time.
export function getJsonLd(path, origin) {
  const abs = (x) => origin + x
  const org = { '@id': abs('/#organization') }, faq = (list) => ({ '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })
  const person = { '@type': 'Person', '@id': abs('/founder#person'), name: site.founder, jobTitle: 'Founder', url: abs('/founder'), image: abs(sitePhoto('darshan-shah-founder')), worksFor: org }
  const out = []
  if (path === '/') out.push(
    { '@type': 'Organization', ...org, name: site.name, alternateName: 'Inviso Bags', url: abs('/'), logo: abs('/logo.png'), image: abs('/share.jpg'), email: site.email, telephone: site.phoneLink, description: site.description, foundingDate: String(site.founded), address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.region, addressCountry: 'IN' }, founder: person,
      knowsAbout: categories.map((c) => c.name), contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: site.phoneLink, email: site.email, areaServed: { '@type': 'Country', name: 'India' } } },
    { '@type': 'WebSite', name: site.name, alternateName: 'Inviso Bags', url: abs('/'), inLanguage: 'en-IN', publisher: org })
  if (path === '/founder') out.push({ '@type': 'ProfilePage', mainEntity: person })
  if (path === '/about') out.push({ '@type': 'AboutPage', url: abs(path), about: org })
  if (path === '/contact') out.push({ '@type': 'ContactPage', url: abs(path), about: org })
  if (path === '/faq') out.push(faq(faqs.map((f) => [f.q, f.a])))
  const [, root, cat, prod] = path.split('/')
  if (root === 'products') {
    const list = prod ? [] : cat ? inCategory(cat) : products
    if (list.length) out.push({ '@type': 'ItemList', name: cat ? categoryBySlug[cat].name : 'Our Products', numberOfItems: list.length, itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: abs(productPath(p)) })) })
    if (cat && !prod) out.push(faq(guides[cat]))
    const trail = [['Home', '/'], ['Our Products', '/products']]
    if (cat) trail.push([categoryBySlug[cat].name, `/products/${cat}`])
    if (prod) trail.push([productBySlug[prod].name, path])
    out.push({ '@type': 'BreadcrumbList', itemListElement: trail.map(([name, x], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(x) })) })
  } else if (root === 'blog' && cat) {
    const p = postBySlug[cat]
    out.push({ '@type': 'BlogPosting', headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, image: abs(postPhoto(p).src), url: abs(path), mainEntityOfPage: abs(path), inLanguage: 'en-IN', author: { '@type': 'Organization', ...org, name: site.name, url: abs('/') }, publisher: { '@type': 'Organization', ...org, name: site.name, logo: abs('/logo.png') } },
      { '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Blog', '/blog'], [p.title, path]].map(([name, x], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(x) })) })
  } else if (path !== '/') out.push({ '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], [getMeta(path).title.split(/[:|,]/)[0].trim(), path]].map(([name, x], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(x) })) })
  return out.map((o) => ({ '@context': 'https://schema.org', ...o }))
}
