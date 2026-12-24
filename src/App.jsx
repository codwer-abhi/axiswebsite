import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
import ScrollEffects from './components/ScrollEffects/ScrollEffects'
import CursorEffects from './components/CursorEffects/CursorEffects'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Services from './pages/Services/Services'
import Products from './pages/Products/Products'
import Portfolio from './pages/Portfolio/Portfolio'
import Contact from './pages/Contact/Contact'
import Blog from './pages/Blog/Blog'
import NotFound from './pages/NotFound/NotFound'
import PDFQRCode from './components/PDFQRCode/PDFQRCode'
import CertificateVerification from './components/CertificateVerification/CertificateVerification'
import './App.css'
import Chatbot from "./components/Chatbot/Chatbot";
function RouteReset() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function App() {
  return (
    <BrowserRouter>
      <RouteReset />
      <ScrollEffects />
      <CursorEffects />
      <Navbar />
      <main><Routes><Route path="/" element={<Home />} /><Route path="/documents" element={<PDFQRCode />} /><Route path="/about" element={<About />} /><Route path="/services" element={<Services />} /><Route path="/products" element={<Products />} /><Route path="/portfolio" element={<Portfolio />} /><Route path="/blog" element={<Blog />} /><Route
  path="/verify-certificate"
  element={<CertificateVerification />}
/><Route path="/contact" element={<Contact />} /><Route path="*" element={<NotFound />} /></Routes></main>

<Chatbot />
      <Footer />
      <ScrollToTop />
    </BrowserRouter>
  )
}

export default App
