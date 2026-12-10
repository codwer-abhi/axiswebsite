import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import './ScrollEffects.css'

function ScrollEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = document.documentElement
    const revealTargets = document.querySelectorAll('main > section, main article, main .section-heading')
    const updateProgress = () => {
      const distance = page.scrollHeight - window.innerHeight
      const progress = distance > 0 ? (window.scrollY / distance) * 100 : 0
      page.style.setProperty('--scroll-progress', `${progress}%`)
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { rootMargin: '0px 0px -48px', threshold: 0.12 })

    revealTargets.forEach((target, index) => {
      target.classList.add('scroll-reveal')
      target.style.setProperty('--reveal-delay', `${Math.min(index * 35, 210)}ms`)
      observer.observe(target)
    })
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateProgress)
      observer.disconnect()
      page.style.removeProperty('--scroll-progress')
    }
  }, [pathname])

  return <div className="scroll-progress" aria-hidden="true" />
}

export default ScrollEffects
