// Run by the daily GitHub job. Updates content/last-published.txt when a new article is due, which makes Vercel rebuild the site.
import { readFileSync, writeFileSync } from 'node:fs'
import { readPosts, todayIST } from './posts.mjs'
const file = 'content/last-published.txt', last = readFileSync(file, 'utf8').trim()
const due = readPosts().filter((p) => p.date <= todayIST() && p.date > last)
if (due.length) { writeFileSync(file, due[0].date + '\n'); console.log(`Publishing: ${due.map((p) => p.title).join('; ')}`) } else console.log('Nothing due today')
