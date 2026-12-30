import { Link } from 'react-router'
import { founder } from '../data/founder.js'
import { sitePhoto } from '../lib/photos.js'
import { FinalCta } from '../components/blocks.jsx'

export function Portrait() {
  const src = sitePhoto('darshan-shah-founder')
  if (src) return <img src={src} srcSet={`${sitePhoto('darshan-shah-founder-560')} 560w, ${src} 1100w`} sizes="(min-width: 768px) 440px, 300px" width="1100" height="1100" alt={`${founder.name}, ${founder.role}`} className="mx-auto aspect-square w-full max-w-[300px] rounded-full object-cover shadow-soft ring-8 ring-white md:max-w-[440px]" />
  return (
    <div role="img" aria-label="Portrait to be added" className="relative grid aspect-[4/5] w-full place-items-center overflow-hidden rounded-3xl bg-beige">
      <svg viewBox="0 0 400 500" className="absolute inset-0 h-full w-full" aria-hidden="true"><circle cx="200" cy="205" r="78" fill="#fff" fillOpacity=".45" /><path d="M40 500c0-112 66-172 160-172s160 60 160 172Z" fill="#fff" fillOpacity=".45" /></svg>
      <span className="relative mt-auto mb-6 rounded-full bg-white px-4 py-1.5 text-[.95rem] font-semibold text-ink-soft">Portrait to be added</span>
    </div>
  )
}

export default function Founder() {
  const [intro, ...rest] = founder.sections
  return (
    <>
      <section className="wrap grid items-center gap-10 pt-12 pb-20 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:pt-20 lg:gap-20">
        <Portrait />
        <div><p className="text-lg font-bold text-forest">{founder.role}</p><h1 className="h-display mt-3">{founder.name}</h1>
          <h2 className="sr-only">{intro.title}</h2><p className="lead mt-7 max-w-xl">{intro.text}</p>
          <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-5 border-t border-line pt-6">{founder.facts.map(([n, t]) => <div key={n} className="flex flex-col-reverse"><dt className="text-ink-soft">{t}</dt><dd className="text-3xl font-bold tracking-tight text-forest">{n}</dd></div>)}</dl>
          <Link to="/contact" className="btn btn-primary mt-8">Get in Touch</Link></div>
      </section>
      <section className="band bg-white"><div className="wrap">
        {rest.map((s) => <div key={s.title} className="grid gap-4 border-t border-line py-10 first:border-0 first:pt-0 last:pb-0 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20"><h2 className="text-2xl">{s.title}</h2><p className="max-w-2xl text-[clamp(1.25rem,2vw,1.6rem)] leading-snug">{s.text}</p></div>)}
        {!founder.verified && <p className="mt-12 rounded-2xl bg-sand px-6 py-4 text-base">Draft profile. This text will be replaced once Darshan Shah approves his biography.</p>}
      </div></section>
      <FinalCta />
    </>
  )
}
