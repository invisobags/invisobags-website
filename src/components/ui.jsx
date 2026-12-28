import { Link } from 'react-router'
import { productPhotos } from '../lib/photos.js'

const paths = {
  arrow: 'M4 12h15M13 6l6 6-6 6', chevron: 'M6 9l6 6 6-6', menu: 'M3 7h18M3 12h18M3 17h18', close: 'M5 5l14 14M19 5L5 19', left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7', search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.5 15.5 21 21',
}
export const Icon = ({ name, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0"><path d={paths[name]} /></svg>
)
export const WhatsAppIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.600-6.100c-.3-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.3-.4.700-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.300-.7.700-1 1.600-.9 2.500.1 1.100.6 2.100 1.300 3 1.300 1.900 2.900 3.200 5 3.900 1.200.4 2.100.4 2.800.300.800-.1 1.500-.7 1.800-1.300.2-.6.2-1.100.1-1.200l-.400-.200Z" /></svg>
)

export const Logo = ({ light }) => (
  <span className="flex items-center gap-3">
    <svg viewBox="24 44 222 256" className="h-10 w-auto" aria-hidden="true">
      <path d="M92 118V99a43 43 0 0 1 86 0v19" fill="none" stroke="#F2AF33" strokeWidth="15" />
      <path d="M50 116H220q10 0 11 10L242 268q1 29-28 29H55q-29 0-28-29L39 126q1-10 11-10Z" fill={light ? '#fff' : '#155B38'} />
      <g fill={light ? '#155B38' : '#fff'}><path d="M87 171a48 55 0 0 0 96 0" fill="none" stroke={light ? '#155B38' : '#fff'} strokeWidth="15" /><circle cx="87" cy="171" r="14" /><circle cx="183" cy="171" r="14" /></g>
    </svg>
    <span className={`font-logo text-[1.35rem] leading-none font-semibold tracking-tight ${light ? 'text-white' : 'text-ink'}`}>Chirag Enterprise</span>
  </span>
)

// Main photo of a product, or any photo object from productPhotos()
export function Photo({ product, photo, className = '', eager, style }) {
  const p = photo || productPhotos(product)[0]
  if (!p) return <span className={`grid place-items-center bg-sand p-6 text-center text-base text-ink-soft ${className}`}>Photo to be added</span>
  return <img src={p.src} alt={p.alt} loading={eager ? 'eager' : 'lazy'} style={style} className={className} />
}

export const Crumbs = ({ trail }) => (
  <nav aria-label="Breadcrumb" className="text-[.95rem] text-ink-soft">
    <ol className="flex flex-wrap gap-x-2 gap-y-1">
      {trail.map(([label, to], i) => <li key={label} className="flex gap-2">{i > 0 && <span aria-hidden="true">/</span>}{to ? <Link to={to} className="hover:text-forest hover:underline">{label}</Link> : <span aria-current="page" className="text-ink">{label}</span>}</li>)}
    </ol>
  </nav>
)

export const External = ({ href, children, ...rest }) => <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>
