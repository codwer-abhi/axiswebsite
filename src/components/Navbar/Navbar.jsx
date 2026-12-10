import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { navigationLinks } from '../../data/navigationData'
import logo from '../../assets/images/ChatGPT_Image_Oct_27,_2025,_04_03_07_PM.png'
import './Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link className="brand" to="/" onClick={closeMenu} aria-label="Axis IT Solution home">
          <span className="brand__image"><img src={logo} alt="Axis IT Solution" /></span>
        </Link>
        <button className="navbar__toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        <nav className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`} aria-label="Main navigation">
          {navigationLinks.map((link) => <NavLink key={link.to} to={link.to} onClick={closeMenu} className={({ isActive }) => isActive ? 'navbar__link navbar__link--active' : 'navbar__link'}>{link.label}</NavLink>)}
          <Link className="navbar__cta" to="/contact" onClick={closeMenu}>Get a free consultation <span>↗</span></Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
