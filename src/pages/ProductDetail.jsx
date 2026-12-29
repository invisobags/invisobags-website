import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { categoryBySlug } from '../data/categories.js'
import { inCategory, productBySlug, products, sizeText } from '../data/products.js'
import { productPhotos } from '../lib/photos.js'
import { waProduct } from '../lib/links.js'
import { FinalCta, ProductGrid } from '../components/blocks.jsx'
import { Crumbs, External, Icon, Photo, WhatsAppIcon } from '../components/ui.jsx'
import Lightbox from '../components/Lightbox.jsx'
import NotFound from './NotFound.jsx'

const ask = 'Available on request'
export function specRows(p) {
  const s = p.specs
  const sizes = s.sizes ? s.sizes.map(sizeText).join(', ') + (s.sizeFormat ? ` (${s.sizeFormat})` : '') : s.sizesNote
  return [['Material', s.material || ask], ['Sizes', sizes || ask], s.gsm && ['Fabric weight', s.gsm], ['Colours', s.colours || ask], ['Printing', s.printing || ask], ['Minimum order', s.moq || ask]].filter(Boolean)
}

// Front of each size drawn to one scale, so buyers can compare them quickly.
function SizeCompare({ sizes }) {
  const max = Math.max(...sizes.map((s) => s[1])), total = sizes.reduce((n, s) => n + s[0], 0)
  return (
    <div>
      <h3 className="text-xl">Compare the sizes</h3><p className="mt-1 text-base text-ink-soft">Front panels drawn to the same scale, in inches.</p>
      <ul className="mt-6 flex items-end gap-[2%]">
        {sizes.map((s) => <li key={s.join()} style={{ width: `${(s[0] / Math.max(total, max * 1.6)) * 92}%` }} className="min-w-0">
          <span className="relative mx-auto block rounded-[3px] bg-beige" style={{ aspectRatio: `${s[0]} / ${s[1]}` }}><span className="absolute bottom-full left-1/4 h-[18%] w-1/2 rounded-t-full border-[3px] border-b-0 border-beige" /></span>
          <span className="mt-3 block text-center text-[clamp(.8rem,1.4vw,1rem)] leading-tight font-bold">{s[0]} × {s[1]}{s[2] && <span className="block font-normal text-ink-soft">× {s[2]}</span>}</span></li>)}
      </ul>
    </div>
  )
}

const Ticks = ({ items }) => <ul className="mt-5 grid gap-3">{items.map((x) => <li key={x} className="flex gap-3"><svg width="20" height="20" viewBox="0 0 20 20" className="mt-1 shrink-0" aria-hidden="true"><path d="M4 10.500l4 4 8-9" fill="none" stroke="#155B38" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" /></svg>{x}</li>)}</ul>

function Detail({ p }) {
  const c = categoryBySlug[p.category], photos = productPhotos(p)
  const [n, setN] = useState(0), [box, setBox] = useState(null)
  const same = inCategory(p.category).filter((x) => x !== p)
  const related = [...same, ...products.filter((x) => x.category !== p.category && x.uses.some((u) => p.uses.includes(u)))].slice(0, 4)
  const rows = specRows(p)
  return (
    <>
      <section className="wrap pt-8 pb-20 md:pt-12">
        <Crumbs trail={[['Home', '/'], ['Our Products', '/products'], [c.name, `/products/${c.slug}`], [p.name]]} />
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-24">
            <button type="button" onClick={() => setBox(n)} disabled={!photos.length} aria-label="Enlarge photo" className="relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-3xl bg-white shadow-soft"><Photo photo={photos[n]} product={p} eager sizes="(min-width: 1024px) 600px, 92vw" className="h-full w-full object-cover" />{photos.length > 0 && <span className="absolute right-4 bottom-4 grid h-12 w-12 place-items-center rounded-full bg-white text-forest"><Icon name="search" /></span>}</button>
            {photos.length > 1 && <ul className="mt-4 grid grid-cols-5 gap-2.5 sm:grid-cols-7 lg:grid-cols-6">{photos.map((x, i) => <li key={x.src}><button type="button" onClick={() => setN(i)} aria-label={`Show photo ${i + 1} of ${photos.length}`} aria-current={i === n} className={`block aspect-square w-full overflow-hidden rounded-xl bg-white border-2 ${i === n ? 'border-forest' : 'border-transparent hover:border-beige'}`}><Photo photo={{ ...x, alt: '' }} sizes="96px" className="h-full w-full object-cover" /></button></li>)}</ul>}
          </div>
          <div>
            <h1 className="text-[clamp(2rem,3.6vw,3rem)]">{p.name}</h1><p className="lead mt-4">{p.short}</p>
            <dl className="mt-7 border-t border-line">{[...rows, ['Customisation', p.custom.join(', ')]].map(([k, v]) => <div key={k} className="grid gap-x-6 border-b border-line py-3.5 sm:grid-cols-[9.5rem_1fr]"><dt className="text-ink-soft">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
            <div className="mt-8 flex flex-wrap gap-3"><External href={waProduct(p.name)} className="btn btn-primary max-sm:w-full"><WhatsAppIcon /> Enquire About This Product</External><Link to="/contact" state={{ product: p.name }} className="btn btn-outline max-sm:w-full">Use the Enquiry Form</Link></div>
          </div>
        </div>
      </section>
      <section className="band bg-white"><div className="wrap">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div><h2 className="h-section">Product Overview</h2><p className="lead mt-5">{p.overview}</p></div>
          <div><h2 className="text-2xl">Features and Benefits</h2><Ticks items={p.features} /></div>
        </div>
        <div className="mt-16 grid gap-12 border-t border-line pt-14 lg:grid-cols-2 lg:gap-20">
          <div><h2 className="text-2xl">Technical Specifications</h2>
            {p.specs.sizes?.length > 1 ? <div className="mt-7"><SizeCompare sizes={p.specs.sizes} /></div> : <p className="mt-4 text-ink-soft">{p.specs.sizes ? `Size shown: ${p.specs.sizes.map(sizeText).join('')}. ${p.specs.sizeFormat}.` : 'Sizes are made to order.'} {p.specs.moq ? '' : 'Ask us for the minimum order quantity.'}</p>}
            {p.specs.gsm && <p className="mt-6"><span className="font-bold">Fabric weight:</span> {p.specs.gsm}</p>}
            {p.specs.moq && <p className="mt-3"><span className="font-bold">Minimum order:</span> {p.specs.moq}</p>}
          </div>
          <div className="grid gap-12 sm:grid-cols-2"><div><h2 className="text-2xl">Available Customization</h2><Ticks items={p.custom} /></div><div><h2 className="text-2xl">Applications</h2><Ticks items={p.uses} /></div></div>
        </div>
      </div></section>
      <section className="band"><div className="wrap"><h2 className="h-section mb-10">Related Products</h2><ProductGrid items={related} /></div></section>
      <FinalCta />
      <Lightbox photos={photos} index={box} onIndex={(i) => { setBox(i); setN(i) }} onClose={() => setBox(null)} showLink={false} />
    </>
  )
}

export default function ProductDetail() {
  const { category, product } = useParams(), p = productBySlug[product]
  return p && p.category === category ? <Detail key={p.slug} p={p} /> : <NotFound />
}
