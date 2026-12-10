import PropTypes from 'prop-types'
import { ArrowUpRight } from 'lucide-react'
import './ProjectCard.css'

function ProjectCard({ project, index }) {
  return (
    <article className={`project-card project-card--${project.accent}`}>
      <div className="project-card__visual"><span className="project-card__index">0{index + 1}</span><div className="project-card__window"><div className="project-card__window-bar"><i /><i /><i /></div><div className="project-card__window-content"><span /><span /><span /><span /></div></div></div>
      <div className="project-card__meta"><span>{project.category}</span><span>{project.tag}</span></div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <a className="project-card__link" href="mailto:info@axisitinfo.com?subject=Project%20enquiry">View project concept <ArrowUpRight size={15} /></a>
    </article>
  )
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    accent: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    tag: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
}

export default ProjectCard
