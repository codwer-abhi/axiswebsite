import { SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import Button from '../../components/Button/Button'
import ProjectCard from '../../components/ProjectCard/ProjectCard'
import SectionHeading from '../../components/SectionHeading/SectionHeading'
import { projects } from '../../data/projectsData'
import './Portfolio.css'

const categories = ['All work', 'Hotel websites', 'Hotel management software', 'Business websites', 'Custom web applications']

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All work')
  const visibleProjects = activeCategory === 'All work' ? projects : projects.filter((project) => project.category === activeCategory)

  return <>
    <section className="page-hero portfolio-hero"><div className="container page-hero__inner"><p className="eyebrow">Our work</p><h1>Ideas made <span>useful.</span></h1><p>A look at the kinds of digital products, websites, and systems we shape for businesses ready to move forward.</p></div></section>
    <section className="page-section portfolio-list"><div className="container"><div className="portfolio-list__head"><SectionHeading eyebrow="Selected projects" title="A point of view, in practice." text="The projects below are demo concepts that show our approach. We do not invent client results or publish private work without permission." /><div className="portfolio-filter"><SlidersHorizontal size={15} /><span>Filter by</span>{categories.map((category) => <button className={activeCategory === category ? 'is-active' : ''} key={category} onClick={() => setActiveCategory(category)}>{category}</button>)}</div></div><div className="portfolio-grid">{visibleProjects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}</div>{visibleProjects.length === 0 && <p className="portfolio-empty">More work in this category will be ready to share soon.</p>}</div></section>
    <section className="portfolio-note page-section page-section--muted"><div className="container portfolio-note__inner"><div><p className="eyebrow">Have a project in mind?</p><h2>Let’s make the <span>next one.</span></h2></div><Button to="/contact">Start a conversation</Button></div></section>
  </>
}

export default Portfolio
