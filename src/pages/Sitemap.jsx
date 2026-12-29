import { Link } from 'react-router'
import { categories } from '../data/categories.js'
import { posts } from '../lib/blog.js'
import { inCategory, productPath } from '../data/products.js'

const main = [['Home', '/'], ['Our Products', '/products'], ['About Us', '/about'], ['Founder', '/founder'], ['Gallery', '/gallery'], ['Blog', '/blog'], ['FAQs', '/faq'], ['Contact Us', '/contact']]
const item = 'inline-block py-1.5 hover:text-forest hover:underline underline-offset-4'

// Built from the product data, so new products appear here automatically.
export default function Sitemap() {
  return (
    <section className="wrap pt-12 pb-24 md:pt-20">
      <h1 className="h-page">Sitemap</h1>
      <p className="lead mt-5 max-w-2xl">Every page on this website, in one place.</p>
      <div className="mt-12 grid gap-x-10 gap-y-12 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
        <div><h2 className="mb-3 text-xl">Main pages</h2><ul>{main.map(([l, to]) => <li key={to}><Link to={to} className={item}>{l}</Link></li>)}</ul></div>
        {categories.map((c) => <div key={c.slug}><h2 className="mb-3 text-xl"><Link to={`/products/${c.slug}`} className="hover:text-forest hover:underline underline-offset-4">{c.name}</Link></h2><ul>{inCategory(c.slug).map((p) => <li key={p.slug}><Link to={productPath(p)} className={item}>{p.name}</Link></li>)}</ul></div>)}
        <div><h2 className="mb-3 text-xl"><Link to="/blog" className="hover:text-forest hover:underline underline-offset-4">Blog</Link></h2><ul>{posts.map((p) => <li key={p.slug}><Link to={`/blog/${p.slug}`} className={item}>{p.title}</Link></li>)}</ul></div>
      </div>
    </section>
  )
}
