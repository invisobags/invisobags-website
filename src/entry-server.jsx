import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import bodyText from 'virtual:post-bodies'
import App from './App.jsx'
import { bodies, posts } from './lib/blog.js'
Object.assign(bodies, bodyText)
export { bodies, posts }
export { allPaths, getJsonLd, getMeta, pageImages } from './lib/meta.js'
export { site } from './data/site.js'
export const render = (path) => renderToString(<StaticRouter location={path}><App /></StaticRouter>)
