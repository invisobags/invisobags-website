import { categories, categoryBySlug } from '../data/categories.js'
import { products, productBySlug, productPath } from '../data/products.js'
import { faqs } from '../data/faqs.js'
import { site } from '../data/site.js'

const pages = {
  '/': ['Custom Eco-Friendly Bags & Packaging | Chirag Enterprise', 'Customised non-woven, cotton and jute bags, pouches and suit covers for retail, corporate gifting, events and food delivery. Explore the range and enquire.'],
  '/products': ['Our Products: Custom Printed Bags | Chirag Enterprise', 'Browse 28 styles across non-woven bags, cotton totes, jute bags, drawstring bags, pouches and suit covers. Filter by category and enquire on WhatsApp.'],
  '/about': ['About Us | Chirag Enterprise', 'Chirag Enterprise specialises in eco-friendly bags and customised packaging in non-woven, cotton and jute for businesses, retailers and gifting.'],
  '/founder': ['Darshan Shah, Founder | Chirag Enterprise', 'Darshan Shah founded Chirag Enterprise in 2018 and has 17 years in the packaging business. Read about his approach to customised bags and packaging.'],
  '/gallery': ['Product Gallery | Chirag Enterprise', 'See the Chirag Enterprise range: non-woven, metallic, cake and thermal bags, cotton totes, jute bags, drawstring bags, pouches and suit covers.'],
  '/contact': ['Contact & Get a Quote | Chirag Enterprise', 'Request a quotation for customised bags and packaging. Call or WhatsApp +91 95951 44495, or send an enquiry to Chirag Enterprise.'],
  '/sitemap': ['Sitemap | Chirag Enterprise', 'All pages on the Chirag Enterprise website: every bag category and product, plus company, gallery, FAQ and contact pages.'],
  '/faq': ['Frequently Asked Questions | Chirag Enterprise', 'Answers on logo printing, sizes, minimum order quantities and quotations for customised bags from Chirag Enterprise.'],
}

export const allPaths = [...Object.keys(pages), ...categories.map((c) => `/products/${c.slug}`), ...products.map(productPath)]

export function getMeta(path) {
  const p = path.length > 1 ? path.replace(/\/$/, '') : path
  if (pages[p]) return { title: pages[p][0], description: pages[p][1] }
  const [, , cat, prod] = p.split('/')
  const product = prod && productBySlug[prod]
  if (p.startsWith('/products/') && product?.category === cat) return { title: `${product.name} | Chirag Enterprise`, description: `${product.short} ${product.specs.moq ? `MOQ ${product.specs.moq}. ` : ''}Custom branding available. Enquire with Chirag Enterprise.` }
  if (p.startsWith('/products/') && !prod && categoryBySlug[cat]) return { title: categoryBySlug[cat].seoTitle, description: categoryBySlug[cat].seoDescription }
  return { title: 'Page not found | Chirag Enterprise', description: 'This page could not be found.', missing: true }
}

// Structured data for search engines, written into each page at build time.
export function getJsonLd(path, origin) {
  const abs = (x) => origin + x
  const out = []
  if (path === '/') out.push({ '@type': 'Organization', name: site.name, url: abs('/'), email: site.email, telephone: site.phoneLink, description: site.description, contactPoint: { '@type': 'ContactPoint', contactType: 'sales', name: site.contactPerson, telephone: site.phoneLink, email: site.email, areaServed: 'IN' } })
  if (path === '/faq') out.push({ '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) })
  const [, root, cat, prod] = path.split('/')
  if (root === 'products') {
    const trail = [['Home', '/'], ['Our Products', '/products']]
    if (cat) trail.push([categoryBySlug[cat].name, `/products/${cat}`])
    if (prod) trail.push([productBySlug[prod].name, path])
    out.push({ '@type': 'BreadcrumbList', itemListElement: trail.map(([name, x], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(x) })) })
  }
  return out.map((o) => ({ '@context': 'https://schema.org', ...o }))
}
