import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { productPath } from '../data/products.js'
import { Icon } from './ui.jsx'

export default function Lightbox({ photos, index, onIndex, onClose, showLink = true }) {
  const ref = useRef(null)
  const [zoom, setZoom] = useState(false)
  const open = index !== null
  useEffect(() => { const d = ref.current; if (open && !d.open) d.showModal(); if (!open && d.open) d.close() }, [open])
  useEffect(() => setZoom(false), [index])
  const go = (n) => onIndex((index + n + photos.length) % photos.length)
  const p = open ? photos[index] : null
  const btn = 'grid h-12 w-12 place-items-center rounded-full bg-white text-ink hover:bg-sand'
  return (
    <dialog ref={ref} onClose={onClose} aria-label="Product photo viewer" onClick={(e) => e.target === ref.current && ref.current.close()}
      onKeyDown={(e) => { if (photos.length > 1 && e.key === 'ArrowRight') go(1); if (photos.length > 1 && e.key === 'ArrowLeft') go(-1) }}
      className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-0">
      {p && (
        <div className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto] gap-3 p-3 sm:p-6" onClick={(e) => e.target === e.currentTarget && ref.current.close()}>
          <div className="flex items-center justify-between text-white"><span className="text-base font-semibold">{index + 1} of {photos.length}</span><button type="button" autoFocus onClick={() => ref.current.close()} aria-label="Close" className={btn}><Icon name="close" /></button></div>
          <div className={`min-h-0 ${zoom ? 'overflow-auto' : 'relative'}`} onClick={(e) => e.target === e.currentTarget && ref.current.close()}>
            <img src={p.src} alt={p.alt} onClick={() => setZoom(!zoom)} className={`rounded-xl bg-white ${zoom ? 'mx-auto w-[min(200vw,1600px)] max-w-none cursor-zoom-out' : 'absolute inset-0 m-auto max-h-full max-w-full cursor-zoom-in'}`} />
          </div>
          <div className="flex items-center justify-between gap-4 text-white">
            {photos.length > 1 ? <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={btn}><Icon name="left" /></button> : <span className="w-12" />}
            <div className="text-center"><p className="font-semibold">{p.product.name}</p>
              <div className="flex flex-wrap justify-center gap-x-5"><button type="button" onClick={() => setZoom(!zoom)} className="min-h-11 text-base underline underline-offset-4">{zoom ? 'Fit to screen' : 'Zoom in'}</button>
              {showLink && <Link to={productPath(p.product)} className="flex min-h-11 items-center text-base underline underline-offset-4">View details</Link>}</div></div>
            {photos.length > 1 ? <button type="button" onClick={() => go(1)} aria-label="Next photo" className={btn}><Icon name="right" /></button> : <span className="w-12" />}
          </div>
        </div>
      )}
    </dialog>
  )
}
