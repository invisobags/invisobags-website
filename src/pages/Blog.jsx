import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { categories, categoryBySlug } from '../data/categories.js'
import { bodies, loadBody, postBySlug, postDate, postPhoto, posts } from '../lib/blog.js'
import { waLink } from '../lib/links.js'
import { FinalCta } from '../components/blocks.jsx'
import { Crumbs, External, Photo, WhatsAppIcon } from '../components/ui.jsx'
import { chip } from './Products.jsx'
import NotFound from './NotFound.jsx'

export const PostCard = ({ p, level: H = 'h2' }) => (
  <article className="group">
    <Link to={`/blog/${p.slug}`} tabIndex={-1} aria-hidden="true" className="zoom block aspect-square overflow-hidden rounded-2xl bg-white"><Photo photo={postPhoto(p)} className="h-full w-full object-cover" /></Link>
    <p className="mt-5 text-base text-ink-soft"><time dateTime={p.date}>{postDate(p.date)}</time></p>
    <H className="mt-1 text-xl leading-snug"><Link to={`/blog/${p.slug}`} className="hover:text-forest">{p.title}</Link></H>
    <p className="mt-2 text-base text-ink-soft">{p.description}</p>
  </article>
)

export function Blog() {
  const [cat, setCat] = useState('all')
  const used = categories.filter((c) => posts.some((p) => p.category === c.slug))
  const shown = posts.filter((p) => cat === 'all' || p.category === cat)
  return (
    <>
      <section className="wrap pt-12 pb-24 md:pt-20">
        <h1 className="h-page">Bag and Packaging Guides</h1><p className="lead mt-5 max-w-2xl">Practical advice on materials, sizes, printing and ordering, for businesses buying customised bags.</p>
        {used.length > 1 && <div className="mt-9 flex flex-wrap gap-2" role="group" aria-label="Filter articles">{[{ slug: 'all', name: 'All' }, ...used].map((c) => <button key={c.slug} type="button" aria-pressed={cat === c.slug} onClick={() => setCat(c.slug)} className={chip(cat === c.slug)}>{c.name}</button>)}</div>}
        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{shown.map((p) => <PostCard key={p.slug} p={p} />)}</div>
      </section>
      <FinalCta />
    </>
  )
}

function Article({ p }) {
  const navigate = useNavigate(), c = categoryBySlug[p.category]
  const [html, setHtml] = useState(bodies[p.slug] || ''), [failed, setFailed] = useState(false)
  useEffect(() => { if (!html) loadBody(p.slug).then(setHtml, () => setFailed(true)) }, [p.slug, html])
  // links inside the text open without reloading the page
  const click = (e) => { const a = e.target.closest('a'); if (a && a.origin === location.origin && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); navigate(a.pathname) } }
  const more = [...posts.filter((x) => x !== p && x.category === p.category), ...posts.filter((x) => x.category !== p.category)].slice(0, 3)
  return (
    <>
      <div className="wrap pt-8 pb-20 md:pt-12">
        <Crumbs trail={[['Home', '/'], ['Blog', '/blog'], [p.title]]} />
        <header className="mt-8 max-w-4xl"><h1 className="h-page">{p.title}</h1><p className="mt-5 text-ink-soft">By Inviso Bags and Packaging, <time dateTime={p.date}>{postDate(p.date)}</time>. {p.minutes} minute read</p></header>
        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
          <div>
            <div className="aspect-square max-w-[600px] overflow-hidden rounded-3xl bg-white"><Photo photo={postPhoto(p)} eager sizes="(min-width: 700px) 600px, 92vw" className="h-full w-full object-cover" /></div>
            <div id="article" data-slug={p.slug} onClick={click} className="prose mt-10" dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
            {failed && <p className="mt-6">This article could not be loaded. <a href={`/blog/${p.slug}`} className="link">Try again</a></p>}
          </div>
          <aside><div className="rounded-3xl bg-sand p-7 lg:sticky lg:top-28"><h2 className="text-xl">Need bags for your business?</h2><p className="mt-3 text-base">Tell us what the bag will carry and we will suggest a style.</p>
            <External href={waLink(`Hello Inviso Bags and Packaging, I read your article "${p.title}" and would like to enquire about bags.`)} className="btn btn-primary btn-sm mt-5"><WhatsAppIcon size={18} /> Ask on WhatsApp</External>
            {c && <p className="mt-5"><Link to={`/products/${c.slug}`} className="link">See {c.name}</Link></p>}</div></aside>
        </div>
      </div>
      {more.length > 0 && <section className="band bg-white"><div className="wrap"><h2 className="h-section mb-10">More Guides</h2><div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{more.map((x) => <PostCard key={x.slug} p={x} level="h3" />)}</div></div></section>}
      <FinalCta />
    </>
  )
}
export function BlogPost() { const p = postBySlug[useParams().slug]; return p ? <Article key={p.slug} p={p} /> : <NotFound /> }
