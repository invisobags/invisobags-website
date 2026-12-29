import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Founder from './pages/Founder.jsx'
import NotFound from './pages/NotFound.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import { Category, Products } from './pages/Products.jsx'
import { About, Contact, Faq, Gallery } from './pages/Simple.jsx'
import { Blog, BlogPost } from './pages/Blog.jsx'
import Sitemap from './pages/Sitemap.jsx'

export default function App() {
  return (
    <Routes><Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="products" element={<Products />} />
      <Route path="products/:category" element={<Category />} />
      <Route path="products/:category/:product" element={<ProductDetail />} />
      <Route path="about" element={<About />} />
      <Route path="founder" element={<Founder />} />
      <Route path="gallery" element={<Gallery />} />
      <Route path="contact" element={<Contact />} />
      <Route path="blog" element={<Blog />} />
      <Route path="blog/:slug" element={<BlogPost />} />
      <Route path="sitemap" element={<Sitemap />} />
      <Route path="faq" element={<Faq />} />
      <Route path="*" element={<NotFound />} />
    </Route></Routes>
  )
}
