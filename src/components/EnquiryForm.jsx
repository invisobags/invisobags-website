import { useEffect, useRef, useState } from 'react'
import { categories } from '../data/categories.js'
import { inCategory } from '../data/products.js'
import { enquiryForm, site } from '../data/site.js'
import { mailLink, waLink } from '../lib/links.js'
import { External, WhatsAppIcon } from './ui.jsx'

const blank = { name: '', company: '', mobile: '', email: '', product: '', quantity: '', message: '' }
const labels = { name: 'Name', company: 'Company', mobile: 'Mobile', email: 'Email', product: 'Product', quantity: 'Quantity', message: 'Requirements' }

export function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your full name.'
  const digits = v.mobile.replace(/\D/g, '')
  if (!/^[+\d][\d\s()-]*$/.test(v.mobile.trim()) || digits.length < 10 || digits.length > 15) e.mobile = 'Enter a mobile number with at least 10 digits.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter an email address, such as name@company.com.'
  if (!v.product) e.product = 'Choose a product, or “Not sure yet”.'
  if (v.message.trim().length < 5) e.message = 'Tell us a little about what you need.'
  return e
}
export const enquiryText = (v) => ['New enquiry for Inviso Bags and Packaging', '', ...Object.keys(labels).filter((k) => v[k].trim()).map((k) => `${labels[k]}: ${v[k].trim()}`)].join('\n')

function Field({ id, label, optional, error, children }) {
  return (
    <div>
      <label htmlFor={`f-${id}`} className="mb-2 block font-bold">{label}{optional && <span className="font-normal text-ink-soft"> (optional)</span>}</label>
      {children}
      {error && <p id={`e-${id}`} className="mt-1.5 text-base font-semibold text-[#A32E22]">{error}</p>}
    </div>
  )
}

export default function EnquiryForm({ product = '' }) {
  const [v, setV] = useState({ ...blank, product })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed | ready
  const form = useRef(null), panel = useRef(null)
  const direct = Boolean(enquiryForm.endpoint)
  useEffect(() => { if (['sent', 'ready', 'failed'].includes(status)) panel.current?.focus() }, [status])

  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: undefined }); if (status !== 'sending') setStatus('idle') }
  const bind = (k) => ({ id: `f-${k}`, name: k, value: v[k], onChange: set(k), className: 'field', 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? `e-${k}` : undefined })

  async function submit(e) {
    e.preventDefault()
    const errs = validate(v)
    setErrors(errs)
    const firstBad = Object.keys(blank).find((k) => errs[k])
    if (firstBad) { form.current.querySelector(`#f-${firstBad}`).focus(); return }
    if (!direct) { setStatus('ready'); return }
    setStatus('sending')
    try {
      const res = await fetch(enquiryForm.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...enquiryForm.extraFields, subject: `Website enquiry: ${v.product}`, ...v }) })
      const body = await res.json().catch(() => ({}))
      if (!res.ok || body.success === false) throw new Error('not accepted')
      setStatus('sent'); setV({ ...blank })
    } catch { setStatus('failed') }
  }

  const channels = (
    <div className="mt-5 flex flex-wrap gap-3">
      <External href={waLink(enquiryText(v))} className="btn btn-primary"><WhatsAppIcon /> Send on WhatsApp</External>
      <a href={mailLink(`Enquiry: ${v.product}`, enquiryText(v))} className="btn btn-outline">Send by email</a>
    </div>
  )

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Full Name" error={errors.name}><input {...bind('name')} autoComplete="name" /></Field>
        <Field id="company" label="Company Name" optional><input {...bind('company')} autoComplete="organization" /></Field>
        <Field id="mobile" label="Mobile Number" error={errors.mobile}><input {...bind('mobile')} type="tel" autoComplete="tel" /></Field>
        <Field id="email" label="Email Address" error={errors.email}><input {...bind('email')} type="email" autoComplete="email" /></Field>
        <Field id="product" label="Product Interested In" error={errors.product}>
          <select {...bind('product')}><option value="">Choose a product</option>{categories.map((c) => <optgroup key={c.slug} label={c.name}>{inCategory(c.slug).map((p) => <option key={p.slug}>{p.name}</option>)}</optgroup>)}<option>Not sure yet</option></select>
        </Field>
        <Field id="quantity" label="Quantity Required" optional><input {...bind('quantity')} inputMode="numeric" /></Field>
      </div>
      <Field id="message" label="Message / Requirements" error={errors.message}><textarea {...bind('message')} rows={5} placeholder="Size, colour, printing, and your delivery city or country" /></Field>
      <div><button type="submit" disabled={status === 'sending'} className="btn btn-primary w-full sm:w-auto disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Submit Enquiry'}</button></div>
      <div ref={panel} tabIndex={-1} aria-live="polite" className="outline-none">
        {status === 'ready' && <div className="rounded-2xl bg-sand p-6"><p className="text-xl font-bold">One last step: send your enquiry</p><p className="mt-2">Your details are filled in. Choose WhatsApp or email, then press send there. Nothing reaches us until you do.</p>{channels}<p className="mt-4 text-base">Or write to {site.email} or call {site.phoneDisplay}.</p></div>}
        {status === 'failed' && <div className="rounded-2xl bg-sand p-6"><p className="text-xl font-bold">Your enquiry was not sent</p><p className="mt-2">Something went wrong on the way. Your details are still here, so you can send them another way.</p>{channels}</div>}
        {status === 'sent' && <div className="rounded-2xl bg-sand p-6"><p className="text-xl font-bold">Enquiry sent</p><p className="mt-2">Thank you. We have your details and will get back to you.</p></div>}
      </div>
    </form>
  )
}
