import { Link } from 'react-router'
import { categories } from '../data/categories.js'
import { products, productBySlug, productPath, sectors } from '../data/products.js'
import { founder } from '../data/founder.js'
import { site } from '../data/site.js'
import { productPhotos, sitePhoto } from '../lib/photos.js'
import { FinalCta, Masonry, ProductGrid } from '../components/blocks.jsx'
import { Portrait } from './Founder.jsx'
import { waExport } from '../lib/links.js'
import { External, Icon, Photo, WhatsAppIcon } from '../components/ui.jsx'

const reasons = [
  ['Customization', 'Different sizes, colours, patterns and printing options.'],
  ['Quality', 'Focus on durable materials and reliable product construction.'],
  ['Versatility', 'Packaging solutions for different business requirements.'],
  ['Sustainable Choices', 'Reusable and eco-conscious product options.'],
  ['Branding', 'Customized printing to showcase customer brands.'],
  ['Product Variety', 'Multiple materials, styles and packaging categories.'],
]
const custom = [
  ['Custom sizes', 'From small pouches to large totes'],
  ['Colour options', 'Matched to your brand'],
  ['Logo printing', 'Screen, offset or flexo'],
  ['Customized patterns', 'Your artwork, or a full-colour panel'],
  ['Handles and borders', 'Matching or contrast, where available'],
]
const pick = (slug, n = 0) => productPhotos(productBySlug[slug])[n]
const galleryPicks = [['non-woven-sheet-bags', 0], ['dual-colour-cotton-tote-bags', 3], ['personalized-name-pouches', 0], ['non-woven-thermal-delivery-bags', 1], ['non-woven-metallic-bags', 3], ['regular-cotton-tote-bags', 1], ['designer-jute-bags', 0], ['non-woven-sparkle-bags', 1], ['round-drawstring-bags', 0], ['customized-printed-cotton-tote-bags', 0], ['premium-suit-covers', 0], ['non-woven-cake-sweet-bags', 1]]

const Skyline = () => {
  const towers = [380, 820], deck = 128
  return (
    <svg viewBox="0 0 1200 190" preserveAspectRatio="xMidYMax slice" className="mt-12 block h-[150px] w-full sm:h-[190px]" aria-hidden="true">
      <g fill="none" stroke="#6EAA65" strokeWidth="1.5">
        {towers.map((x) => [1, 2, 3, 4, 5, 6, 7, 8].map((i) => <path key={x + '-' + i} d={`M${x - i * 25} ${deck}L${x} ${14 + i * 5}L${x + i * 25} ${deck}`} />))}
      </g>
      <g fill="none" stroke="#D9C6A3" strokeLinecap="round">
        {towers.map((x) => <path key={x} strokeWidth="5" d={`M${x} 8V62M${x} 62L${x - 15} 150M${x} 62L${x + 15} 150`} />)}
        <path strokeWidth="5" d={`M-10 ${deck}H1210`} />
        <path strokeWidth="2" d="M-10 184H1210" />
      </g>
      <g className="train">
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${i * 132} 153)`}><path d={i === 3 ? 'M0 0H112Q126 0 128 26H0Z' : 'M0 0H128V26H0Z'} fill="#F8F8F3" /><path d="M0 19H127" stroke="#6EAA65" strokeWidth="4" />{[8, 34, 74, 100].map((w) => <rect key={w} x={w} y="5" width="15" height="9" rx="1.500" fill="#155B38" />)}<rect x="55" y="4" width="13" height="22" fill="#155B38" /></g>)}
      </g>
    </svg>
  )
}

export default function Home() {
  return (
    <>
      <section className="grid bg-white lg:min-h-[min(calc(100svh-76px),800px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)]">
        <div className="flex items-center px-[clamp(1.25rem,4vw,3rem)] py-12 lg:py-14 lg:pl-[max(3rem,calc((100vw-1280px)/2+3rem))]">
          <div className="rise max-w-xl">
            <h1 className="h-display">Packaging That Carries Your Brand.</h1>
            <p className="lead mt-6 max-w-lg">Discover premium, customizable and sustainable bag solutions designed to make your brand stand out.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link to="/products" className="btn btn-primary">Explore Our Products</Link><Link to="/contact" className="btn btn-outline">Get a Quote</Link></div>
            <ul className="mt-10 grid gap-x-6 gap-y-3 border-t border-line pt-6 text-[.975rem] leading-snug font-semibold sm:grid-cols-3"><li>Sustainable Packaging Solutions</li><li>Custom Branding & Printing</li><li>Quality-Focused Products</li></ul>
          </div>
        </div>
        <div className="relative min-h-[88vw] sm:min-h-[70vw] lg:min-h-0"><img src={sitePhoto('custom-jute-and-cotton-bags')} srcSet={`${sitePhoto('custom-jute-and-cotton-bags-800')} 800w, ${sitePhoto('custom-jute-and-cotton-bags')} 1700w`} sizes="(min-width: 1024px) 51vw, 100vw" alt="Inviso Bags and Packaging branded jute bag and a printed cotton bag with green handles" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[35%_60%]" /></div>
      </section>

      <section className="overflow-hidden bg-forest pt-16 text-white md:pt-20"><div className="wrap grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
        <h2 className="h-page"><span className="block">We are not just fast... </span><span className="block text-beige">We are Mumbai city fast.</span></h2>
        <p className="max-w-md text-lg text-white/85">This city never stands still, and neither do we. From your first message to the finished bags, we answer quickly, keep decisions simple and keep your order moving.</p>
      </div><Skyline /></section>

      <section className="band"><div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <img src={sitePhoto('printed-bag-range')} srcSet={`${sitePhoto('printed-bag-range-800')} 800w, ${sitePhoto('printed-bag-range')} 1600w`} sizes="(min-width: 1024px) 560px, 92vw" width="1600" height="1568" alt="Three shelves of bags by Inviso Bags and Packaging: printed jute bags, multicolor non-woven bags, jewellery bags and cooler bags" loading="lazy" className="h-auto w-full rounded-3xl bg-white shadow-soft" />
        <div><h2 className="h-section">Your Partner in Smarter Packaging Solutions</h2>
          <p className="lead mt-6">At Inviso Bags and Packaging, we offer a diverse range of bags and packaging solutions designed for businesses, retailers, gifting and everyday applications. From customized non-woven and cotton bags to premium jute bags and specialized packaging, our focus is on delivering products that combine functionality, presentation and brand visibility.</p>
          <Link to="/about" className="btn btn-outline mt-8">About Us</Link></div>
      </div></section>

      <section className="band bg-white"><div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6"><h2 className="h-section">Explore Our Product Range</h2><Link to="/products" className="link">See all {products.length} products</Link></div>
        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {categories.map((c) => (
            <li key={c.slug}><Link to={`/products/${c.slug}`} className="group block">
              <span className="zoom block aspect-square overflow-hidden rounded-3xl bg-ivory"><Photo product={productBySlug[c.cover]} className="h-full w-full object-cover" /></span>
              <h3 className="mt-6 text-2xl">{c.name}</h3><p className="mt-2 text-ink-soft">{c.short}</p>
              <span className="mt-4 inline-flex items-center gap-2 font-bold text-forest">Explore Collection <span className="transition-transform group-hover:translate-x-1"><Icon name="arrow" size={18} /></span></span>
            </Link></li>
          ))}
        </ul>
      </div></section>

      <section className="band"><div className="wrap"><h2 className="h-section">Featured Products</h2><p className="lead mt-4 mb-12 max-w-2xl">A selection from across the range. Each one can carry your branding.</p><ProductGrid items={products.filter((p) => p.featured).slice(0, 8)} /></div></section>

      <section className="band bg-sand"><div className="wrap grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 className="h-section">Why Choose Inviso Bags and Packaging?</h2>
        <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2">{reasons.map(([t, d]) => <div key={t} className="border-t-2 border-forest/20 pt-5"><dt className="text-xl font-bold">{t}</dt><dd className="mt-2 text-ink-soft">{d}</dd></div>)}</dl>
      </div></section>

      <section className="band bg-white"><div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div><h2 className="h-section"><span className="block">Your Brand. </span><span className="block">Your Design. </span><span className="block">Your Packaging.</span></h2>
          <p className="lead mt-6">Tell us how the bag will be used and what it should say about you. We will work through the options with you, from the base fabric to the final print.</p>
          <dl className="mt-8 border-t border-line">{custom.map(([t, d]) => <div key={t} className="grid gap-x-6 border-b border-line py-3.5 sm:grid-cols-[11.5rem_1fr]"><dt className="font-bold">{t}</dt><dd className="text-ink-soft">{d}</dd></div>)}</dl>
          <Link to="/contact" className="btn btn-primary mt-8">Discuss Your Design</Link></div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5">{[['non-woven-metallic-bags', 1], ['personalized-name-pouches', 0], ['customized-printed-cotton-tote-bags', 1], ['designer-jute-bags', 0]].map(([s, n]) => <Link key={s} to={productPath(productBySlug[s])} className="zoom aspect-square overflow-hidden rounded-2xl bg-ivory"><Photo photo={pick(s, n)} className="h-full w-full object-cover" /></Link>)}</div>
      </div></section>

      <section className="band"><div className="wrap">
        <h2 className="h-section">Made for the Way You Do Business</h2><p className="lead mt-4 max-w-2xl">Where our bags are used, and a good place to start for each.</p>
        <ul className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map((s) => <li key={s.name} className="grid grid-cols-[96px_1fr] gap-5 border-t border-line py-7">
            <span className="h-24 w-24 overflow-hidden rounded-2xl bg-white"><Photo sizes="96px" product={productBySlug[s.picks[0]]} className="h-full w-full object-cover" /></span>
            <div><h3 className="text-lg leading-snug">{s.name}</h3><p className="mt-1.5 text-base text-ink-soft">{s.text}</p>
              <p className="mt-2 flex flex-col text-base">{s.picks.map((x) => <Link key={x} to={productPath(productBySlug[x])} className="py-0.5 font-bold text-forest hover:underline">{productBySlug[x].name}</Link>)}</p></div></li>)}
        </ul>
      </div></section>

      <section className="band bg-sand"><div className="wrap">
        <h2 className="h-section">Delivered Across India. Open to Export.</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-16">
          <div className="border-t-2 border-forest/20 pt-6"><h3 className="text-2xl">Pan-India delivery</h3><p className="mt-3 max-w-md text-ink-soft">We are based in Mumbai and deliver to businesses across the country. Share your city and pincode, and we will confirm delivery for your order.</p><Link to="/contact" className="btn btn-primary mt-6">Get a Quote</Link></div>
          <div className="border-t-2 border-forest/20 pt-6"><h3 className="text-2xl">Export orders</h3><p className="mt-3 max-w-md text-ink-soft">Buying from outside India? We already have export experience and hold an Import Export Code (IEC). Tell us which product you need and your destination country.</p><External href={waExport} className="btn btn-outline mt-6"><WhatsAppIcon /> Send an Export Enquiry</External></div>
        </div>
        <div className="mt-12 rounded-3xl bg-white p-7 sm:p-10"><h3 className="text-lg">Where we have exported</h3>
          <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4 text-lg leading-snug font-bold text-forest sm:text-xl lg:grid-cols-4">{site.exportedTo.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div></section>

      <section className="band bg-white"><div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6"><h2 className="h-section">From Our Catalogue</h2><Link to="/gallery" className="link">View the full gallery</Link></div>
        <Masonry photos={galleryPicks.map(([s, n]) => pick(s, n)).filter(Boolean)} />
      </div></section>

      <section className="band"><div className="wrap grid items-center gap-10 md:grid-cols-[minmax(0,320px)_1fr] lg:gap-20">
        <Portrait />
        <div><h2 className="h-section">Meet the Founder</h2><p className="mt-5 text-2xl font-bold text-forest">{founder.name}</p><p className="lead mt-3 max-w-xl">{founder.summary}</p><Link to="/founder" className="btn btn-outline mt-8">View Founder Profile</Link></div>
      </div></section>

      <FinalCta />
    </>
  )
}
