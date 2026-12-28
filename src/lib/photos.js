// Finds photographs in src/assets. Add or remove image files there; no code changes are needed.
const files = import.meta.glob('/src/assets/**/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' })

export const productPhotos = (p) =>
  Object.keys(files)
    .filter((k) => k.startsWith(`/src/assets/products/${p.slug}/`))
    .sort()
    .map((k, i) => ({ src: files[k], alt: i ? `${p.name}, view ${i + 1}` : p.name, product: p }))

// Site images: src/assets/site/hero.webp, founder.jpg ...
export const sitePhoto = (name) => {
  const k = Object.keys(files).find((f) => f.replace(/\.\w+$/, '') === `/src/assets/site/${name}`)
  return k ? files[k] : null
}
