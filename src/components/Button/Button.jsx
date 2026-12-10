import PropTypes from 'prop-types'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Button.css'

function Button({ children, to, href, variant = 'primary', className = '', type = 'button', onClick }) {
  const classNames = `button button--${variant} ${className}`

  if (to) {
    return <Link className={classNames} to={to}>{children}<ArrowUpRight size={16} strokeWidth={2.2} /></Link>
  }

  if (href) {
    return <a className={classNames} href={href}>{children}<ArrowUpRight size={16} strokeWidth={2.2} /></a>
  }

  return <button className={classNames} type={type} onClick={onClick}>{children}<ArrowUpRight size={16} strokeWidth={2.2} /></button>
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  to: PropTypes.string,
  href: PropTypes.string,
  variant: PropTypes.string,
  className: PropTypes.string,
  type: PropTypes.string,
  onClick: PropTypes.func,
}

export default Button
