import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { categories } from '../data/categories.js'
import { site } from '../data/site.js'
import { waGeneral, mailLink } from '../lib/links.js'
import { getMeta } from '../lib/meta.js'
import { External, Icon, Logo, WhatsAppIcon } from './ui.jsx'

const nav = [['Home', '/'], ['Our Products', '/products'], ['About Us', '/about'], ['Founder', '/founder'], ['Gallery', '/gallery'], ['Blog', '/blog'], ['Contact Us', '/contact']]
const navCls = ({ isActive }) => `py-2 text-[.98rem] font-semibold transition-colors hover:text-forest ${isActive ? 'text-forest' : 'text-ink'}`

function ProductsMenu() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const btn = useRef(null)
  useEffect(() => setOpen(false), [pathname])
  return (
    <li className="relative flex items-center" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => { if (e.key === 'Escape' && open) { setOpen(false); btn.current?.focus() } }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
      <NavLink to="/products" className={navCls}>Our Products</NavLink>
      <button ref={btn} type="button" aria-expanded={open} aria-controls="products-menu" aria-label="Show product categories" onClick={() => setOpen(!open)} className="grid h-11 w-8 place-items-center">
        <span className={`transition-transform ${open ? 'rotate-180' : ''}`}><Icon name="chevron" size={17} /></span>
      </button>
      <div id="products-menu" hidden={!open} className="absolute top-full -left-6 w-72 pt-3">
        <ul className="rounded-2xl border border-line bg-white p-2 shadow-soft">
          {categories.map((c) => <li key={c.slug}><Link to={`/products/${c.slug}`} className="block rounded-xl px-4 py-2.5 font-semibold hover:bg-ivory hover:text-forest">{c.name}</Link></li>)}
          <li className="mt-1 border-t border-line pt-1"><Link to="/products" className="flex items-center justify-between rounded-xl px-4 py-2.5 font-semibold text-forest hover:bg-ivory">All products <Icon name="arrow" size={17} /></Link></li>
        </ul>
      </div>
    </li>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => { removeEventListener('keydown', esc); document.documentElement.style.overflow = '' }
  }, [open])
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory">
      <div className="wrap flex h-[76px] items-center justify-between gap-6">
        <Link to="/" aria-label="Inviso Bags and Packaging, home"><Logo /></Link>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-6">
            {nav.map(([label, to]) => to === '/products' ? <ProductsMenu key={to} /> : <li key={to}><NavLink to={to} end={to === '/'} className={navCls}>{label}</NavLink></li>)}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn btn-primary btn-sm hidden sm:inline-flex">Get a Quote</Link>
          <button type="button" className="grid h-12 w-12 place-items-center rounded-full xl:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} size={26} /></button>
        </div>
      </div>
      <div id="mobile-menu" hidden={!open} className="absolute inset-x-0 top-full h-[calc(100dvh-76px)] overflow-y-auto bg-ivory xl:hidden">
        <nav aria-label="Mobile" className="wrap flex min-h-full flex-col pt-4 pb-10">
          <ul>
            {nav.map(([label, to]) => (
              <li key={to} className="border-b border-line py-1.5">
                <NavLink to={to} end={to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `block py-2.5 text-2xl font-bold tracking-tight ${isActive ? 'text-forest' : ''}`}>{label}</NavLink>
                {to === '/products' && <ul className="grid pb-3 sm:grid-cols-2">{categories.map((c) => <li key={c.slug}><Link to={`/products/${c.slug}`} onClick={() => setOpen(false)} className="block py-2.5 font-semibold text-ink-soft">{c.name}</Link></li>)}</ul>}
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Link to="/contact" onClick={() => setOpen(false)} className="btn btn-primary">Get a Quote</Link>
            <External href={waGeneral} className="btn btn-outline"><WhatsAppIcon /> WhatsApp</External>
          </div>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  const h = 'mb-4 text-base font-bold tracking-normal text-white'
  const a = 'inline-block py-1.5 text-white/80 hover:text-white hover:underline underline-offset-4'
  return (
    <footer className="bg-forest-deep text-white">
      <div className="wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1.3fr]">
        <div><Logo light /><p className="mt-5 max-w-xs text-white/80">{site.description}</p></div>
        <div><h2 className={h}>Explore</h2><ul>{[...nav, ['FAQs', '/faq'], ['Sitemap', '/sitemap']].map(([l, to]) => <li key={to}><Link to={to} className={a}>{l}</Link></li>)}</ul></div>
        <div><h2 className={h}>Products</h2><ul>{categories.map((c) => <li key={c.slug}><Link to={`/products/${c.slug}`} className={a}>{c.name}</Link></li>)}</ul></div>
        <div><h2 className={h}>Contact</h2>
          <ul>
            <li className="py-1.5 text-white/80">{site.contactPerson}</li>
            <li className="py-1.5 text-white/80">{site.city}, India</li>
            <li className="py-1.5 text-white/80">{site.delivery}</li>
            <li><a href={`tel:${site.phoneLink}`} className={a}>{site.phoneDisplay}</a></li>
            <li><a href={mailLink('Enquiry')} className={a}>{site.email}</a></li>
            <li className="mt-4"><External href={waGeneral} className="btn btn-light btn-sm"><WhatsAppIcon size={18} /> Chat on WhatsApp</External></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15"><p className="wrap py-6 text-[.925rem] text-white/75">© {new Date().getFullYear()} {site.name}. All rights reserved.</p></div>
    </footer>
  )
}

export default function Layout() {
  const { pathname, hash } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    const m = getMeta(pathname)
    document.title = m.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', m.description)
    if (first.current) { first.current = false; return }
    if (!hash) { scrollTo({ top: 0, behavior: 'instant' }); document.getElementById('main')?.focus({ preventScroll: true }) }
  }, [pathname, hash])
  return (
    <>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main').focus() }} className="sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-white">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none"><Outlet /></main>
      <Footer />
      <External href={waGeneral} aria-label="Enquire on WhatsApp" className="fixed right-4 bottom-4 z-30 grid h-14 w-14 place-items-center rounded-full bg-forest text-white shadow-soft ring-2 ring-white transition-colors hover:bg-forest-deep sm:right-6 sm:bottom-6"><WhatsAppIcon size={28} /></External>
    </>
  )
}
