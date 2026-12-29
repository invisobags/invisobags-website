import { site } from '../data/site.js'

export const waLink = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
export const waGeneral = waLink('Hello Chirag Enterprise, I would like to enquire about your bags and packaging.')
export const waExport = waLink('Hello Chirag Enterprise, I would like to enquire about an export order.\n\nProduct:\nQuantity:\nDestination country:')
export const waProduct = (name) => waLink(`Hello Chirag Enterprise, I would like to enquire about: ${name}. Please share sizes, customisation options and a quotation.`)
export const mailLink = (subject, body = '') => `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`
