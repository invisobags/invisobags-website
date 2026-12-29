// Reads the articles in content/blog. Only articles dated today or earlier (India time) are published.
import { readdirSync, readFileSync } from 'node:fs'
import { marked } from 'marked'

export const todayIST = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())

export function readPosts(dir = 'content/blog') {
  return readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => {
    const [, head, body] = readFileSync(`${dir}/${f}`, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
    const meta = Object.fromEntries(head.split('\n').map((l) => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]))
    return { slug: f.replace('.md', ''), ...meta, body }
  }).sort((a, b) => b.date.localeCompare(a.date))
}

export function published(until = process.env.BLOG_DATE || todayIST()) {
  const posts = readPosts().filter((p) => p.date <= until), live = new Set(posts.map((p) => p.slug))
  return posts.map(({ body, ...meta }) => {
    // a link to an article that is not out yet becomes plain text
    const text = body.replace(/\[([^\]]+)\]\(\/blog\/([\w-]+)\)/g, (m, label, slug) => (live.has(slug) ? m : label))
    return { ...meta, minutes: Math.max(2, Math.round(text.split(/\s+/).length / 210)), html: marked.parse(text).replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, '</table></div>') }
  })
}
