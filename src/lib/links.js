import { site } from '../data/site.js'

export const waLink = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
export const waGeneral = waLink('Hello Inviso Bags and Packaging, I would like to enquire about your bags and packaging.')
export const waExport = waLink('Hello Inviso Bags and Packaging, I would like to enquire about an export order.\n\nProduct:\nDestination country:')
export const waProduct = (name) => waLink(`Hello Inviso Bags and Packaging, I would like to enquire about: ${name}. Please share sizes, customisation options and a quotation.`)
export const mailLink = (subject, body = '') => `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`
