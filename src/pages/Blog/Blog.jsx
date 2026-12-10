import { ArrowUpRight, Clock3, Search } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../../components/Button/Button'
import SectionHeading from '../../components/SectionHeading/SectionHeading'
import { blogCategories, blogPosts } from '../../data/blogData'
import './Blog.css'

function Blog() {
  const [activeCategory, setActiveCategory] = useState(blogCategories[0])
  const filteredPosts = activeCategory === 'All insights' ? blogPosts : blogPosts.filter((post) => post.category === activeCategory)
  const featuredPost = blogPosts[0]

  return <>
    <section className="page-hero blog-hero"><div className="container page-hero__inner"><p className="eyebrow">The Axis journal</p><h1>Ideas for better <span>business days.</span></h1><p>Thoughts on hospitality, digital experiences, and the technology that helps good teams do their best work.</p></div></section>
    <section className="blog-feature page-section"><div className="container"><div className="blog-feature__image"><img src={featuredPost.image} alt={featuredPost.alt} /><span>Featured insight</span></div><div className="blog-feature__content"><div className="blog-meta"><span>{featuredPost.category}</span><span>{featuredPost.date}</span></div><h2>{featuredPost.title}</h2><p>{featuredPost.excerpt}</p><div className="blog-feature__bottom"><span><Clock3 size={14} /> {featuredPost.readTime}</span><Link to="/contact">Talk about this topic <ArrowUpRight size={15} /></Link></div></div></div></section>
    <section className="page-section page-section--muted blog-library"><div className="container"><div className="blog-library__head"><SectionHeading eyebrow="From the journal" title="A little clarity for the road ahead." text="Practical ideas and considered perspectives from the Axis team." /><div className="blog-filter"><Search size={15} />{blogCategories.map((category) => <button className={activeCategory === category ? 'is-active' : ''} key={category} onClick={() => setActiveCategory(category)}>{category}</button>)}</div></div><div className="blog-grid">{filteredPosts.map((post) => <article className="blog-card" key={post.id}><Link className="blog-card__image" to="/contact"><img src={post.image} alt={post.alt} /><span>Read insight <ArrowUpRight size={15} /></span></Link><div className="blog-card__body"><div className="blog-meta"><span>{post.category}</span><span>{post.date}</span></div><h3>{post.title}</h3><p>{post.excerpt}</p><div className="blog-card__footer"><span><Clock3 size={13} /> {post.readTime}</span><Link to="/contact" aria-label={`Talk about ${post.title}`}><ArrowUpRight size={16} /></Link></div></div></article>)}</div></div></section>
    <section className="blog-cta page-section"><div className="container blog-cta__inner"><div><p className="eyebrow">Have a question behind the question?</p><h2>Let’s make the next <span>idea useful.</span></h2></div><Button to="/contact">Start a conversation</Button></div></section>
  </>
}

export default Blog
