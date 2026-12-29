import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { categories, categoryBySlug } from '../data/categories.js'
import { inCategory, orderGuide, products, productBySlug } from '../data/products.js'
import { waProduct } from '../lib/links.js'
import { guides } from '../data/guides.js'
import { postsFor } from '../lib/blog.js'
import { FaqList, FinalCta, ProductGrid } from '../components/blocks.jsx'
import { Crumbs, External, Icon, Photo, WhatsAppIcon } from '../components/ui.jsx'
import { specRows } from './ProductDetail.jsx'
import NotFound from './NotFound.jsx'

export const chip = (on) => `min-h-11 rounded-full border-[1.5px] px-4 py-2 text-[.975rem] font-semibold transition-colors ${on ? 'border-forest bg-forest text-white' : 'border-line bg-white hover:border-forest'}`

export function Products() {
  const [cat, setCat] = useState('all'), [q, setQ] = useState('')
  const words = q.toLowerCase().replace(/[-]/g, ' ').split(/\s+/).filter(Boolean)
  const shown = products.filter((p) => (cat === 'all' || p.category === cat) && words.every((w) => [p.name, p.short, categoryBySlug[p.category].name, p.specs.material, p.specs.colours, ...p.uses, ...p.features].join(' ').toLowerCase().replace(/[-]/g, ' ').includes(w.replace(/s$/, ''))))
  return (
    <>
      <section className="wrap flex flex-wrap items-end justify-between gap-7 pt-12 pb-10 md:pt-20"><div><h1 className="h-page max-w-3xl">Our Products</h1><p className="lead mt-5 max-w-2xl">{products.length} products in six categories, made to order and ready for your branding.</p></div><label className="relative block w-full sm:w-80"><span className="sr-only">Search products</span><span className="absolute top-1/2 left-4 -translate-y-1/2 text-ink-soft"><Icon name="search" size={19} /></span><input id="product-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" className="field pl-12" /></label></section>
      <section className="wrap pb-24" aria-label="Product list"><h2 className="sr-only">All products</h2>
        <div className="mb-10 border-y border-line py-5">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">{[{ slug: 'all', name: 'All' }, ...categories].map((c) => <button key={c.slug} type="button" aria-pressed={cat === c.slug} onClick={() => setCat(c.slug)} className={chip(cat === c.slug)}>{c.name}</button>)}</div>
        </div>
        <p className="sr-only" aria-live="polite">{shown.length} products shown</p>
        {shown.length ? <ProductGrid items={shown} eager /> : <div className="rounded-3xl bg-white p-10"><p className="text-xl font-bold">No products match that search</p><p className="mt-2 text-ink-soft">Try a material such as jute or cotton, or clear the search. We can also help if you describe what you need.</p><div className="mt-6 flex flex-wrap gap-3"><button type="button" className="btn btn-primary btn-sm" onClick={() => { setQ(''); setCat('all') }}>Show all products</button><Link to="/contact" className="btn btn-outline btn-sm">Send an enquiry</Link></div></div>}
      </section>
      <section className="band bg-white"><div className="wrap">
        <h2 className="h-section">Sizes and Minimum Orders at a Glance</h2>
        <table className="mt-10 w-full border-collapse text-left max-md:block"><thead className="max-md:sr-only"><tr className="bg-forest text-white"><th className="rounded-l-xl px-5 py-4">Product</th><th className="px-5 py-4">Sizes in inches</th><th className="rounded-r-xl px-5 py-4">Minimum order, pieces</th></tr></thead>
          <tbody className="max-md:block">{orderGuide.map(([a, b, c]) => <tr key={a} className="border-b border-line max-md:block max-md:py-4"><th scope="row" className="px-5 py-4 font-bold max-md:block max-md:p-0 max-md:text-lg">{a}</th><td className="px-5 py-4 max-md:block max-md:p-0"><span className="text-ink-soft md:hidden">Sizes: </span>{b}</td><td className="px-5 py-4 max-md:block max-md:p-0"><span className="text-ink-soft md:hidden">Minimum order: </span>{c === 'Ask us' ? <Link to="/contact" className="link">Ask us</Link> : c}</td></tr>)}</tbody></table>
      </div></section>
      <FinalCta />
    </>
  )
}

export function Category() {
  const c = categoryBySlug[useParams().category]
  if (!c) return <NotFound />
  const items = inCategory(c.slug)
  return (
    <>
      <section className="bg-white"><div className="wrap grid items-center gap-10 py-10 lg:grid-cols-2 lg:gap-16 lg:py-14">
        <div><Crumbs trail={[['Home', '/'], ['Our Products', '/products'], [c.name]]} /><h1 className="h-page mt-6">{c.name}</h1><p className="lead mt-5 max-w-xl">{c.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3"><External href={waProduct(c.name)} className="btn btn-primary"><WhatsAppIcon /> Enquire on WhatsApp</External><Link to="/contact" className="btn btn-outline">Get a Quote</Link></div></div>
        <div className="aspect-square overflow-hidden lg:max-w-[520px] lg:w-full lg:justify-self-end rounded-3xl bg-ivory"><Photo sizes="(min-width: 1024px) 520px, 92vw" product={productBySlug[c.cover]} eager className="h-full w-full object-cover" /></div>
      </div></section>
      <section className="band"><div className="wrap"><h2 className="h-section mb-12">{items.length} Styles to Choose From</h2><ProductGrid items={items} /></div></section>
      <section className="band bg-sand"><div className="wrap"><h2 className="h-section">Features and Benefits</h2><dl className="mt-10 grid gap-10 md:grid-cols-3">{c.benefits.map(([t, d]) => <div key={t} className="border-t-2 border-forest/20 pt-5"><dt className="text-xl font-bold">{t}</dt><dd className="mt-2 text-ink-soft">{d}</dd></div>)}</dl></div></section>
      <section className="band bg-white"><div className="wrap">
        <h2 className="h-section">Technical Specifications</h2>
        <div className="mt-10 border-t border-line">{items.map((p) => <div key={p.slug} className="grid gap-4 border-b border-line py-7 lg:grid-cols-[1fr_2.4fr] lg:gap-10"><h3 className="text-xl">{p.name}</h3><dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2 xl:grid-cols-3">{specRows(p).map(([k, x]) => <div key={k}><dt className="text-base text-ink-soft">{k}</dt><dd className="font-semibold">{x}</dd></div>)}</dl></div>)}</div>
        <div className="mt-14 grid gap-6 rounded-3xl bg-ivory p-7 sm:p-10 lg:grid-cols-[2fr_1fr] lg:items-center"><div><h2 className="text-2xl">Customising {c.name}</h2><p className="mt-3 max-w-2xl text-ink-soft">{c.custom}</p></div><div className="lg:text-right"><Link to="/contact" className="btn btn-primary">Send Your Requirements</Link></div></div>
      </div></section>
      <section className="band"><div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div><h2 className="h-section">Buying {c.name}: Common Questions</h2>
          <h3 className="mt-9 text-lg">Other categories</h3><ul className="mt-2">{categories.filter((x) => x !== c).map((x) => <li key={x.slug}><Link to={`/products/${x.slug}`} className="inline-block py-1.5 font-semibold text-forest hover:underline underline-offset-4">{x.name}</Link></li>)}</ul></div>
        <FaqList items={guides[c.slug].map(([q, a]) => ({ q, a }))} />
      </div></section>
      {postsFor(c.slug).length > 0 && <section className="band bg-white"><div className="wrap grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20"><h2 className="h-section">Guides for Buyers</h2><ul className="border-t border-line">{postsFor(c.slug).slice(0, 5).map((p) => <li key={p.slug} className="border-b border-line py-4"><Link to={`/blog/${p.slug}`} className="text-lg font-bold hover:text-forest hover:underline underline-offset-4">{p.title}</Link></li>)}</ul></div></section>}
      <FinalCta />
    </>
  )
}
