import { ArrowUpRight, Compass, HeartHandshake, Lightbulb, ShieldCheck, Target, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../../components/Button/Button'
import SectionHeading from '../../components/SectionHeading/SectionHeading'
import './About.css'

const values = [
  { icon: Target, title: 'Clarity', text: 'We make the complex feel understandable, so good decisions can happen sooner.' },
  { icon: HeartHandshake, title: 'Partnership', text: 'We work alongside your team, with openness, respect, and shared ownership.' },
  { icon: Lightbulb, title: 'Curiosity', text: 'We stay interested in what could be better, not just what has always been done.' },
  { icon: ShieldCheck, title: 'Reliability', text: 'We build with care and stand behind the systems that keep your business moving.' },
]

function About() {
  return <>
    <section className="page-hero about-hero"><div className="container page-hero__inner"><p className="eyebrow">About Axis IT Solution</p><h1>Good technology starts with <span>understanding.</span></h1><p>We are a technology partner for hospitality businesses and ambitious teams who want digital work to feel more considered, more useful, and more human.</p></div></section>
    <section className="page-section about-story"><div className="container about-story__grid"><div><p className="eyebrow">Our story</p><h2>Built at the intersection of <span>people and possibility.</span></h2></div><div className="about-story__copy"><p>Axis IT Solution was created around a simple belief: technology works best when it respects the people using it. We bring together product thinking, design craft, and technical care to create digital solutions that fit the way your business actually works.</p><p>Our work is especially rooted in hospitality, where every detail matters and every minute counts. That perspective shapes everything we build, from the quiet confidence of a hotel website to the operational clarity of a management system.</p><Link className="text-link" to="/contact">Tell us what you are building <ArrowUpRight size={16} /></Link></div></div></section>
    <section className="page-section page-section--muted about-vision"><div className="container about-vision__grid"><div className="about-vision__panel"><span className="about-vision__label">01 / Vision</span><Compass size={38} /><h2>Make digital feel <span>natural.</span></h2><p>We imagine a future where the best business technology does not get in the way. It creates more space for teams to focus on service, creativity, and growth.</p></div><div className="about-vision__panel about-vision__panel--dark"><span className="about-vision__label">02 / Mission</span><Users size={38} /><h2>Give good businesses <span>better tools.</span></h2><p>We make thoughtful, dependable digital solutions accessible to the businesses that are shaping their industries every day.</p></div></div></section>
    <section className="page-section about-values"><div className="container"><SectionHeading eyebrow="What guides us" title="Principles we bring to every brief." text="Our values are practical. They shape the questions we ask, the details we notice, and the way we show up after launch." /><div className="values-grid">{values.map(({ icon: Icon, title, text }) => <article className="value-card" key={title}><Icon size={24} /><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <section className="page-section page-section--light about-expertise"><div className="container about-expertise__grid"><div><p className="eyebrow">Our expertise</p><h2>Deep enough to be useful. <span>Wide enough to be ready.</span></h2></div><div className="expertise-list"><div><strong>Hospitality</strong><span>HMS · guest journeys · direct booking</span></div><div><strong>Experience</strong><span>Strategy · UX · visual systems</span></div><div><strong>Technology</strong><span>Web platforms · automation · support</span></div></div></div></section>
    <section className="about-cta page-section"><div className="container about-cta__inner"><div><p className="eyebrow">Let’s make something useful</p><h2>Bring us the <span>hard part.</span></h2><p>We will bring a clear point of view and the care to make it work.</p></div><Button to="/contact">Start a conversation</Button></div></section>
  </>
}

export default About
