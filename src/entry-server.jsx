import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App.jsx'
export { allPaths, getJsonLd, getMeta, pageImages } from './lib/meta.js'
export { site } from './data/site.js'
export const render = (path) => renderToString(<StaticRouter location={path}><App /></StaticRouter>)
