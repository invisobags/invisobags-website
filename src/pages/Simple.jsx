import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { faqs } from '../data/faqs.js'
import { products, productBySlug } from '../data/products.js'
import { site } from '../data/site.js'
import { mailLink, waGeneral } from '../lib/links.js'
import { productPhotos } from '../lib/photos.js'
import { FaqList, FinalCta, Masonry } from '../components/blocks.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import { External, Photo, WhatsAppIcon } from '../components/ui.jsx'
import { chip } from './Products.jsx'

const ph = (slug, n = 0) => productPhotos(productBySlug[slug])[n]
const about = [
  ['Our product philosophy', 'A bag has two jobs. It has to carry something well, and it has to represent whoever gave it. We look at both before suggesting a material or style.', 'regular-cotton-tote-bags', 2],
  ['Our approach to customization', 'We start with your requirement: contents, size, quantity and occasion. Then we settle the fabric, the handles and borders, and the print that suits your artwork.', 'customized-printed-cotton-tote-bags', 1],
  ['Our quality commitment', 'We focus on durable materials, reinforced stitching and dependable construction, so the bag keeps doing its job after the first use.', 'premium-jute-bags', 0],
  ['Our sustainability focus', 'Cotton and jute are natural, biodegradable materials, and our non-woven bags are washable and made for many trips. A bag that is used again is the point of the exercise.', 'dual-colour-cotton-tote-bags', 2],
]
const values = [['Clarity', 'Straight answers on what is possible, what is not, and what we need to confirm.'], ['Reliability', 'Products you can count on, described as they are.'], ['Care for your brand', 'Your logo is on the bag, so presentation matters.'], ['Responsible choices', 'Reusable options wherever they fit the requirement.']]

export function About() {
  return (
    <>
      <section className="wrap grid items-center gap-10 pt-12 pb-20 md:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div><h1 className="h-page">Building Better Packaging Solutions.</h1><p className="lead mt-6">Inviso Bags and Packaging specializes in eco-friendly bags and packaging solutions, offering a diverse range of products made from non-woven, cotton and jute materials. We focus on customized packaging solutions that help businesses present their brands through practical, reusable and visually appealing products.</p>
          <p className="mt-4 text-ink-soft">Based in Mumbai, the company was founded in 2018 by <Link to="/founder" className="link">Darshan Shah</Link>, who has 17 years in the packaging business. We deliver pan-India and have exported to Dubai, Sri Lanka, the Maldives, Seychelles, Australia, the United States, Canada and many countries in Africa.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link to="/products" className="btn btn-primary">Explore Our Products</Link><Link to="/founder" className="btn btn-outline">Meet the Founder</Link></div></div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5"><Photo eager photo={ph('designer-jute-bags')} className="aspect-square w-full rounded-2xl object-cover" /><Photo eager photo={ph('non-woven-metallic-bags')} className="aspect-square w-full rounded-2xl object-cover" /><Photo eager photo={ph('makeup-pouches')} className="aspect-square w-full rounded-2xl object-cover" /><Photo eager photo={ph('regular-cotton-tote-bags')} className="aspect-square w-full rounded-2xl object-cover" /></div>
      </section>
      <section className="band bg-white"><div className="wrap grid gap-16 md:gap-24">{about.map(([t, d, s, n], i) => <div key={t} className="grid items-center gap-8 md:grid-cols-2 lg:gap-24"><Photo photo={ph(s, n)} sizes="(min-width: 768px) 540px, 92vw" className={`mx-auto aspect-square w-full max-w-[540px] rounded-3xl object-cover ${i % 2 ? 'md:order-2' : ''}`} /><div><h2 className="h-section">{t}</h2><p className="lead mt-5 max-w-lg">{d}</p></div></div>)}</div></section>
      <section className="band bg-sand"><div className="wrap"><h2 className="h-section">Our Business Values</h2><dl className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">{values.map(([t, d]) => <div key={t} className="border-t-2 border-forest/20 pt-5"><dt className="text-xl font-bold">{t}</dt><dd className="mt-2 text-ink-soft">{d}</dd></div>)}</dl></div></section>
      <FinalCta />
    </>
  )
}

const by = (...s) => (p) => s.includes(p.slug), cat = (c) => (p) => p.category === c
const filters = [['All', () => true], ['Non-woven bags', by('standard-non-woven-bags', 'non-woven-sheet-bags', 'non-woven-sparkle-bags')], ['Multicolor bags', by('multicolor-non-woven-bags')], ['Jewellery bags', by('jewellery-bags')], ['Metallic bags', by('non-woven-metallic-bags')], ['Cake bags', by('non-woven-cake-sweet-bags')], ['Thermal / cooler bags', by('non-woven-thermal-delivery-bags')], ['Cotton totes', cat('cotton-tote-bags')], ['Jute bags', cat('jute-bags')], ['Drawstring bags', cat('drawstring-bags')], ['Pouches', cat('cotton-jute-pouches')], ['Suit covers', cat('suit-covers')]]
// Mix products so the "All" view shows the whole range from the start.
const all = (() => { const sets = products.map(productPhotos), out = []; for (let i = 0; sets.some((s) => s[i]); i++) sets.forEach((s) => s[i] && out.push(s[i])); return out })()

export function Gallery() {
  const [f, setF] = useState(0)
  const shown = all.filter((x) => filters[f][1](x.product))
  return (
    <>
      <section className="wrap pt-12 pb-24 md:pt-20"><h1 className="h-page">Product Gallery</h1><p className="lead mt-5 max-w-2xl">Photographs from our catalogue. Select any photo to see it larger.</p>
        <div className="mt-9 mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter photos">{filters.map(([l], i) => <button key={l} type="button" aria-pressed={f === i} onClick={() => setF(i)} className={chip(f === i)}>{l}</button>)}</div>
        <p className="sr-only" aria-live="polite">{shown.length} photos shown</p>
        <Masonry key={f} photos={shown} />
        <p className="mt-8 text-base text-ink-soft">Brand names and logos on the bags show printing examples and belong to their respective owners.</p>
      </section>
      <FinalCta />
    </>
  )
}

export function Contact() {
  const { state } = useLocation()
  const row = 'border-b border-line py-5'
  return (
    <>
      <section className="wrap grid items-start gap-12 pt-12 pb-24 md:pt-20 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div><h1 className="h-page">Tell Us What You Need to Carry</h1><p className="lead mt-5">For a quote, send us the bag type, size, quantity and your logo or artwork.</p>
          <dl className="mt-9 border-t border-line">
            <div className={row}><dt className="text-ink-soft">Company</dt><dd className="text-xl font-bold">{site.name}</dd></div>
            <div className={row}><dt className="text-ink-soft">Contact person</dt><dd className="text-xl font-bold">{site.contactPerson}</dd></div>
            <div className={row}><dt className="text-ink-soft">Location</dt><dd className="text-xl font-bold">{site.city}, India</dd></div>
            <div className={row}><dt className="text-ink-soft">Delivery</dt><dd className="text-xl font-bold">{site.delivery}</dd></div>
            <div className={row}><dt className="text-ink-soft">Phone</dt><dd><a href={`tel:${site.phoneLink}`} className="text-xl font-bold hover:text-forest hover:underline">{site.phoneDisplay}</a></dd></div>
            <div className={row}><dt className="text-ink-soft">Email</dt><dd><a href={mailLink('Enquiry')} className="text-xl font-bold break-words hover:text-forest hover:underline">{site.email}</a></dd></div>
          </dl>
          <External href={waGeneral} className="btn btn-primary mt-8"><WhatsAppIcon /> Enquire on WhatsApp</External></div>
        <div className="rounded-3xl bg-white p-6 shadow-soft sm:p-10"><h2 className="mb-7 text-3xl">Enquiry Form</h2><EnquiryForm product={state?.product || ''} /></div>
      </section>
      <section className="band bg-white"><div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20"><div><h2 className="h-section">Common Questions</h2><Link to="/faq" className="link mt-5 inline-block">See all FAQs</Link></div><FaqList items={faqs.filter((_, i) => [1, 3, 4].includes(i))} /></div></section>
    </>
  )
}

export function Faq() {
  return (<><section className="wrap grid gap-10 pt-12 pb-24 md:pt-20 lg:grid-cols-[1fr_1.7fr] lg:gap-20"><div><h1 className="h-page">Frequently Asked Questions</h1><p className="lead mt-5">Can’t find your answer? Ask us directly.</p><Link to="/contact" className="btn btn-outline mt-7">Contact Us</Link></div><FaqList items={faqs} /></section><FinalCta /></>)
}
