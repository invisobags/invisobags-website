// Finds photographs in src/assets. Add or remove image files there; no code changes are needed.
// A file with the same name in src/assets/thumbs/<slug>/ (480 px wide) is used on phones and small cards when present.
const files = import.meta.glob('/src/assets/**/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' })

export const productPhotos = (p) =>
  Object.keys(files)
    .filter((k) => k.startsWith(`/src/assets/products/${p.slug}/`))
    .sort()
    .map((k, i) => ({ src: files[k], small: files[k.replace('/products/', '/thumbs/')], alt: i ? `${p.name}, view ${i + 1}` : p.name, product: p }))

// Site images, by file name without extension
export const sitePhoto = (name) => {
  const k = Object.keys(files).find((f) => f.replace(/\.\w+$/, '') === `/src/assets/site/${name}`)
  return k ? files[k] : null
}
