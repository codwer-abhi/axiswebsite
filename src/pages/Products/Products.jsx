import { ArrowRight, BarChart3, BedDouble, CalendarDays, FileText, Gauge, ReceiptText, UsersRound, Utensils } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../../components/Button/Button'
import SectionHeading from '../../components/SectionHeading/SectionHeading'
import './Products.css'

const features = [
  { icon: Gauge, title: 'Live dashboard', text: 'See the pulse of your property without digging through reports.' },
  { icon: CalendarDays, title: 'Reservations', text: 'Keep arrivals, departures, and availability moving together.' },
  { icon: BedDouble, title: 'Room management', text: 'Know the status of every room and every turn.' },
  { icon: UsersRound, title: 'Guest experience', text: 'Give your team the context to make each stay feel personal.' },
  { icon: ReceiptText, title: 'Billing & invoices', text: 'Make charges clear, accurate, and easier to reconcile.' },
  { icon: BarChart3, title: 'Reports & insights', text: 'Turn daily activity into decisions with useful visibility.' },
]

function Products() {
  return <>
    <section className="page-hero products-hero"><div className="container page-hero__inner"><p className="eyebrow">Axis HMS / Hotel management system</p><h1>Run every stay with <span>more clarity.</span></h1><p>A calm, connected operating system for hotels that want to spend less time chasing information and more time creating great stays.</p><div className="products-hero__actions"><Button to="/contact">Request a demo</Button><Link className="text-link text-link--light" to="#features">Explore the platform <ArrowRight size={16} /></Link></div></div></section>
    <section className="page-section products-preview"><div className="container"><div className="products-preview__top"><div><p className="eyebrow">One connected view</p><h2>Designed around the <span>hotel day.</span></h2></div><p>From first booking to final invoice, Axis HMS gives every part of your operation a shared source of truth.</p></div><div className="products-dashboard"><div className="products-dashboard__nav"><strong><span>A</span> axis hms</strong><small>Property: The Juniper House⌄</small><div><span>Search</span><span>Help</span><b>AS</b></div></div><div className="products-dashboard__layout"><aside><span className="is-active"><Gauge size={14} /> Overview</span><span><CalendarDays size={14} /> Reservations</span><span><BedDouble size={14} /> Rooms</span><span><UsersRound size={14} /> Guests</span><span><Utensils size={14} /> Restaurant</span><span><FileText size={14} /> Reports</span></aside><div className="products-dashboard__content"><div className="products-dashboard__heading"><div><small>Tuesday, 14 May 2024</small><h3>Good morning, Amara</h3></div><span className="products-dashboard__status">All systems operational</span></div><div className="products-dashboard__cards"><div><small>Occupancy</small><strong>84.6%</strong><i>↗ 12.4%</i></div><div><small>Arrivals today</small><strong>42</strong><i>↗ 8.2%</i></div><div><small>Departures</small><strong>28</strong><i>↘ 3.1%</i></div><div><small>Revenue</small><strong>$28.4k</strong><i>↗ 18.6%</i></div></div><div className="products-dashboard__lower"><div className="products-dashboard__graph"><div><strong>Occupancy overview</strong><span>Last 7 days⌄</span></div><div className="graph-lines"><i /><i /><i /><i /><i /><i /><i /></div></div><div className="products-dashboard__arrivals"><strong>Today’s arrivals</strong><span>View all <ArrowRight size={12} /></span><div><b>JS</b><p><strong>Jordan Smith</strong><small>Suite 204 · 3 nights</small></p><em>Checked in</em></div><div><b>MK</b><p><strong>Maya Kapoor</strong><small>Room 118 · 2 nights</small></p><em>Arriving</em></div></div></div></div></div></div></div></section>
    <section id="features" className="page-section page-section--muted products-features"><div className="container"><SectionHeading eyebrow="Everything in its place" title="Built for the details that make a difference." text="Powerful enough for the operation. Simple enough for every member of the team." /><div className="feature-grid">{features.map(({ icon: Icon, title, text }) => <article key={title}><Icon size={22} /><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <section className="page-section products-outcomes"><div className="container products-outcomes__grid"><div><p className="eyebrow">What changes</p><h2>A better day for <span>every team.</span></h2></div><div className="outcome-list"><div><strong>01</strong><p><b>Front desk</b><span>Less searching. More confident service.</span></p></div><div><strong>02</strong><p><b>Hotel managers</b><span>A clearer view of what needs attention.</span></p></div><div><strong>03</strong><p><b>Owners</b><span>Reliable insight for better decisions.</span></p></div></div></div></section>
    <section className="products-cta page-section"><div className="container products-cta__inner"><div><p className="eyebrow">See it in action</p><h2>Your next shift starts <span>here.</span></h2></div><Button to="/contact">Request a demo</Button></div></section>
  </>
}

export default Products
