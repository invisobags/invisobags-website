import { Link } from 'react-router'
import { categories } from '../data/categories.js'
export default function NotFound() {
  return <section className="wrap py-24 md:py-32"><h1 className="h-page">We can’t find that page</h1><p className="lead mt-5 max-w-xl">The address may have changed. Try one of our product categories, or go back to the homepage.</p><ul className="mt-8 flex flex-wrap gap-3">{categories.map((c) => <li key={c.slug}><Link to={`/products/${c.slug}`} className="btn btn-outline btn-sm">{c.name}</Link></li>)}</ul><Link to="/" className="btn btn-primary mt-8">Go to Homepage</Link></section>
}
