import { ArrowLeft, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import './NotFound.css'

function NotFound() {
  return <section className="not-found"><div className="container not-found__inner"><Compass size={45} /><p className="eyebrow">404 / Page not found</p><h1>Looks like this page <span>took a wrong turn.</span></h1><p>The page you are looking for may have moved, or it may never have checked in.</p><Link className="not-found__link" to="/"><ArrowLeft size={16} /> Back to home</Link></div></section>
}

export default NotFound
