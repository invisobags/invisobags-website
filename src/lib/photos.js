// Finds photographs in src/assets. Add or remove image files there; no code changes are needed.
// Product photos are square, 1600 px. Smaller copies with the same name in mid/ (900 px) and thumbs/ (480 px)
// are used on cards and phones when present.
// The shareable preview (embed) leaves the largest size out to keep its file small.
const files = import.meta.env.MODE === 'embed'
  ? import.meta.glob(['/src/assets/**/*.{jpg,jpeg,png,webp}', '!/src/assets/products/**'], { eager: true, query: '?url', import: 'default' })
  : import.meta.glob('/src/assets/**/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' })
const main = import.meta.env.MODE === 'embed' ? 'mid' : 'products'

export const productPhotos = (p) =>
  Object.keys(files)
    .filter((k) => k.startsWith(`/src/assets/${main}/${p.slug}/`))
    .sort()
    .map((k, i) => {
      const at = (dir) => files[k.replace(`/${main}/`, `/${dir}/`)]
      const set = [[at('thumbs'), 480], [at('mid'), 900], [at('products'), 1600]].filter(([f]) => f).map(([f, w]) => `${f} ${w}w`)
      return { src: files[k], set: set.length > 1 ? set.join(', ') : undefined, alt: i ? `${p.name}, view ${i + 1}` : p.name, product: p }
    })

// Site images, by file name without extension
export const sitePhoto = (name) => {
  const k = Object.keys(files).find((f) => f.replace(/\.\w+$/, '') === `/src/assets/site/${name}`)
  return k ? files[k] : null
}
