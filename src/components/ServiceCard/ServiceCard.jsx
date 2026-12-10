import PropTypes from 'prop-types'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './ServiceCard.css'

function ServiceCard({ service, compact = false }) {
  const Icon = service.icon
  return (
    <article className={`service-card ${compact ? 'service-card--compact' : ''}`}>
      <div className="service-card__top"><span className="service-card__number">{service.number}</span><Icon size={25} strokeWidth={1.5} /></div>
      <h3>{service.shortTitle}</h3>
      <p>{service.description}</p>
      <Link className="service-card__link" to="/services">Explore service <ArrowUpRight size={15} /></Link>
    </article>
  )
}

ServiceCard.propTypes = {
  service: PropTypes.shape({
    icon: PropTypes.elementType.isRequired,
    number: PropTypes.string.isRequired,
    shortTitle: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
  compact: PropTypes.bool,
}

export default ServiceCard
