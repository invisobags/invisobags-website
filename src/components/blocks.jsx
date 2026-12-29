import { useState } from 'react'
import { Link } from 'react-router'
import { productPath } from '../data/products.js'
import { waGeneral, waProduct } from '../lib/links.js'
import { External, Icon, Photo, WhatsAppIcon } from './ui.jsx'
import Lightbox from './Lightbox.jsx'

export function ProductCard({ p, eager }) {
  return (
    <article className="group flex flex-col">
      <Link to={productPath(p)} tabIndex={-1} aria-hidden="true" className="zoom block aspect-square overflow-hidden rounded-2xl bg-white shadow-soft"><Photo product={p} eager={eager} className="h-full w-full object-cover" /></Link>
      <h3 className="mt-5 text-xl leading-snug"><Link to={productPath(p)} className="hover:text-forest">{p.name}</Link></h3>
      <p className="mt-2 text-base text-ink-soft">{p.short}</p>
      <p className="mt-3 mb-5 text-base"><span className="font-bold">Customise:</span> {p.custom.join(', ').toLowerCase()}</p>
      <div className="mt-auto flex flex-wrap gap-2">
        <Link to={productPath(p)} className="btn btn-outline btn-sm">View Details</Link>
        <External href={waProduct(p.name)} className="btn btn-sm px-2 text-forest hover:underline"><WhatsAppIcon size={18} /> Enquire Now<span className="sr-only"> about {p.name}</span></External>
      </div>
    </article>
  )
}

export const ProductGrid = ({ items, eager }) => <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 xl:grid-cols-4">{items.map((p, i) => <ProductCard key={p.slug} p={p} eager={eager && i < 4} />)}</div>

export function Masonry({ photos }) {
  const [i, setI] = useState(null)
  return (
    <>
      <div className="columns-2 gap-3 sm:gap-5 md:columns-3 xl:columns-4">
        {photos.map((p, n) => (
          <button key={p.src} type="button" onClick={() => setI(n)} aria-label={`Enlarge photo: ${p.alt}`} className="zoom group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-white sm:mb-5">
            <Photo photo={p} sizes="(min-width: 1280px) 290px, (min-width: 768px) 31vw, 47vw" className="block h-auto w-full" style={{ aspectRatio: 'auto 1 / 1' }} />
            <span className="absolute inset-x-0 bottom-0 hidden bg-ink/80 px-4 py-2.5 text-left text-[.95rem] font-semibold text-white group-hover:block group-focus-visible:block">{p.product.name}</span>
          </button>
        ))}
      </div>
      <Lightbox photos={photos} index={i} onIndex={setI} onClose={() => setI(null)} />
    </>
  )
}

export function FinalCta({ title = 'Looking for the Right Packaging Solution?', text = "Tell us what you need. Let's find the right bag and packaging solution for your business." }) {
  return (
    <section className="bg-forest text-white">
      <div className="wrap grid items-center gap-8 py-16 md:py-20 lg:grid-cols-[1.5fr_1fr]">
        <div><h2 className="h-section">{title}</h2><p className="mt-4 max-w-xl text-lg text-white/85">{text}</p></div>
        <div className="flex flex-wrap gap-3 lg:justify-end"><External href={waGeneral} className="btn btn-light"><WhatsAppIcon /> Enquire on WhatsApp</External><Link to="/contact" className="btn btn-ghost">Contact Us</Link></div>
      </div>
    </section>
  )
}

export const FaqList = ({ items }) => (
  <div className="border-t border-line">
    {items.map((f, i) => (
      <details key={f.q} open={i === 0} className="group border-b border-line">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">{f.q}<span className="text-forest transition-transform group-open:rotate-180"><Icon name="chevron" /></span></summary>
        <div className="max-w-2xl pb-6 text-ink-soft"><p>{f.a}</p>{f.link && <Link to={f.link[1]} className="link mt-3 inline-block">{f.link[0]}</Link>}</div>
      </details>
    ))}
  </div>
)
