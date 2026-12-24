
import { ArrowUpRight, Globe2, Mail, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import logo from '../../assets/images/axislogo.png'
import { navigationLinks } from '../../data/navigationData'
import { services } from '../../data/servicesData'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">

          <div className="footer__brand">
            <Link className="brand" to="/">
              <span className="brand__image">
                <img src={logo} alt="Axis IT Solution" />
              </span>
            </Link>

            <p>
              Thoughtful technology for hospitality businesses and ambitious teams.
            </p>

            <a
              className="footer__email"
              href="mailto:info@axisitinfo.com"
            >
              <Mail size={15} />
              info@axisitinfo.com
            </a>

            <a
              className="footer__phone"
              href="tel:+919956124390"
            >
              <Phone size={15} />
              +91 9956124390
            </a>
          </div>

          <div className="footer__links">

            <div>
              <h3>Explore</h3>
              {navigationLinks.slice(0, 7).map((link) => (
                <Link key={link.to} to={link.to}>
                  {link.label}
                </Link>
              ))}
              <Link to="/verify-certificate">
  Verify Certificate
</Link>
<Link to="/documents">pdf</Link>
            </div>

            <div>
              <h3>Capabilities</h3>
              {services.slice(0, 5).map((service) => (
                <Link key={service.shortTitle} to="/services">
                  {service.shortTitle}
                </Link>
              ))}
            </div>

            <div>
              <h3>Connect</h3>
              <Link to="/contact">
                Start a conversation <ArrowUpRight size={14} />
              </Link>

              <span className="footer__socials">
                <a aria-label="LinkedIn" href="mailto:info@axisitinfo.com">
                  <Globe2 size={16} />
                </a>
                <a aria-label="Instagram" href="mailto:info@axisitinfo.com">
                  <Mail size={16} />
                </a>
              </span>
            </div>

          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} Axis IT Solution. All rights reserved.
          </span>
          <span>Built for better business days.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
