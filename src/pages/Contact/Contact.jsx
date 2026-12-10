import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import Button from '../../components/Button/Button'
import './Contact.css'

const initialForm = { name: '', email: '', phone: '', company: '', service: '', budget: '', message: '' }

function Contact() {
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
    setError('')
    setStatus('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name || !form.email || !form.message) {
      setError('Please add your name, business email, and a short message.')
      return
    }
    const subject = encodeURIComponent(`New enquiry from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nCompany / Hotel: ${form.company}\nService: ${form.service}\nBudget: ${form.budget}\n\nMessage:\n${form.message}`)
    setStatus('Opening your email app with the enquiry details…')
    window.location.href = `mailto:info@axisitinfo.com?subject=${subject}&body=${body}`
  }

  return <>
    <section className="page-hero contact-hero"><div className="container page-hero__inner"><p className="eyebrow">Start a conversation</p><h1>Let’s talk about <span>what’s next.</span></h1><p>Tell us what you are working toward. We will come back with a clear next step, not a generic pitch.</p></div></section>
    <section className="page-section contact-section"><div className="container contact-grid"><div className="contact-aside"><p className="eyebrow">Contact Axis</p><h2>Good work starts with a <span>good brief.</span></h2><p>Whether you are improving hotel operations, planning a new digital experience, or simply exploring what is possible, we would love to hear from you.</p><div className="contact-details"><a href="mailto:info@axisitinfo.com"><span><Mail size={17} /></span><div><small>Email</small><strong>info@axisitinfo.com</strong></div></a><a href="mailto:info@axisitinfo.com"><span><Phone size={17} /></span><div><small>Phone</small><strong>Schedule a call by email</strong></div></a><div><span><MapPin size={17} /></span><div><small>Working with</small><strong>Hotels, resorts & growing businesses</strong></div></div></div></div><div className="contact-form-wrap"><div className="contact-form-wrap__head"><div><p className="eyebrow">Project enquiry</p><h2>Tell us a little more.</h2></div><span>Usually replies within 1–2 business days</span></div><form onSubmit={handleSubmit} noValidate><div className="form-row"><label>Full name<input name="name" value={form.name} onChange={handleChange} placeholder="Your name" /></label><label>Business email<input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@company.com" /></label></div><div className="form-row"><label>Phone number <em>optional</em><input name="phone" value={form.phone} onChange={handleChange} placeholder="Your phone number" /></label><label>Company / hotel name <em>optional</em><input name="company" value={form.company} onChange={handleChange} placeholder="Your business" /></label></div><div className="form-row"><label>Service required<select name="service" value={form.service} onChange={handleChange}><option value="">Select a service</option><option>Hotel management software</option><option>Hotel website development</option><option>Custom software development</option><option>Business automation</option><option>IT consulting & support</option></select></label><label>Project budget <em>optional</em><select name="budget" value={form.budget} onChange={handleChange}><option value="">Choose a range</option><option>Under $5,000</option><option>$5,000 – $15,000</option><option>$15,000 – $30,000</option><option>$30,000+</option><option>Not sure yet</option></select></label></div><label>How can we help?<textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us about the challenge, opportunity, or idea..." rows="5" /></label>{error && <p className="form-message form-message--error">{error}</p>}{status && <p className="form-message form-message--status">{status}</p>}<Button type="submit">Send enquiry <Send size={15} /></Button></form></div></div></section>
    <section className="contact-bottom page-section page-section--muted"><div className="container contact-bottom__inner"><span>Prefer email?</span><a href="mailto:info@axisitinfo.com">info@axisitinfo.com <span>↗</span></a></div></section>
  </>
}

export default Contact
