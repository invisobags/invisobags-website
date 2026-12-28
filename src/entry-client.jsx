import { useEffect } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter, useLocation, useNavigate } from 'react-router'
import App from './App.jsx'
import './index.css'

// Embedded preview: pages are addressed as #products--jute-bags because the preview has no server routes.
const toHash = (p) => p.slice(1).replaceAll('/', '--')
const fromHash = () => '/' + location.hash.slice(1).replaceAll('--', '/')
function HashSync() {
  const { pathname } = useLocation(), navigate = useNavigate()
  useEffect(() => { if (fromHash() !== pathname) location.hash = toHash(pathname) }, [pathname])
  useEffect(() => { const f = () => navigate(fromHash()); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [navigate])
  return null
}

const root = document.getElementById('root')
if (import.meta.env.MODE === 'embed') createRoot(root).render(<MemoryRouter initialEntries={[fromHash()]}><HashSync /><App /></MemoryRouter>)
else {
  const app = <BrowserRouter><App /></BrowserRouter>
  root.firstElementChild ? hydrateRoot(root, app) : createRoot(root).render(app)
}
