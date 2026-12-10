import { ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../../components/Button/Button'
import SectionHeading from '../../components/SectionHeading/SectionHeading'
import { services } from '../../data/servicesData'
import './Services.css'

function Services() {
  return <>
    <section className="page-hero services-hero"><div className="container page-hero__inner"><p className="eyebrow">Capabilities</p><h1>Digital systems that <span>move with you.</span></h1><p>One partner for the moments that matter: shaping the experience, building the system, and making sure it keeps working.</p></div></section>
    <section className="page-section services-intro"><div className="container services-intro__grid"><SectionHeading eyebrow="How we help" title="Useful technology, without the unnecessary layers." /><p>Every business has its own rhythm. We work from your reality to create tools that feel natural to use, straightforward to manage, and ready for what is next.</p></div></section>
    <section className="page-section page-section--muted services-list"><div className="container">{services.map((service, index) => { const Icon = service.icon; return <article className="service-detail" key={service.number} id={`service-${index + 1}`}><div className="service-detail__number">{service.number}</div><div className="service-detail__icon"><Icon size={27} /></div><div className="service-detail__content"><p className="eyebrow">{service.shortTitle}</p><h2>{service.title}</h2><p>{service.detail}</p><ul>{service.features.map((feature) => <li key={feature}><Check size={15} /> {feature}</li>)}</ul><Link className="text-link" to="/contact">Talk about this service <ArrowUpRight size={16} /></Link></div><div className="service-detail__visual"><div className="service-detail__visual-line" /><span>AXIS / {service.number}</span><div className="service-detail__visual-shape" /></div></article> })}</div></section>
    <section className="services-cta page-section"><div className="container services-cta__inner"><SectionHeading eyebrow="Not sure where to start?" title="Bring us the question." text="We can help you find the right first step, even if the brief is still taking shape." /><Button to="/contact">Get a free consultation</Button></div></section>
  </>
}

export default Services
