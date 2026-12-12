import { useEffect, useLayoutEffect, useState } from 'react'
import Particles from './components/backgrounds/Particles.jsx'
import ClickSpark from './components/effects/ClickSpark.jsx'
import DecryptedText from './components/effects/DecryptedText.jsx'
import ScrollProgress from './components/effects/ScrollProgress.jsx'
import SiteHeader from './components/layout/SiteHeader.jsx'
import SiteFooter from './components/layout/SiteFooter.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import Projects from './sections/Projects.jsx'
import './styles/portfolio.css'

const PAGE_PARTICLE_COLORS = ['#ffffff', '#edf4ff', '#bfdcff', '#8abaff']
const COMPACT_VIEW_QUERY = '(max-width: 899px), (max-height: 520px)'

function App() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isCompactViewport, setIsCompactViewport] = useState(() => window.matchMedia(COMPACT_VIEW_QUERY).matches)
  const [introFinished, setIntroFinished] = useState(false)
  const [isIntroLeaving, setIsIntroLeaving] = useState(false)
  const [showIntro, setShowIntro] = useState(true)

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('intro-active', showIntro)
    return () => document.documentElement.classList.remove('intro-active')
  }, [showIntro])

  useEffect(() => {
    if (!introFinished) return undefined
    const leaveTimer = window.setTimeout(() => setIsIntroLeaving(true), 450)
    const removeTimer = window.setTimeout(() => setShowIntro(false), 2200)
    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(removeTimer)
    }
  }, [introFinished])

  useEffect(() => {
    let frame = 0
    const updateHeader = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const scrollY = window.scrollY
        setIsScrolled(wasScrolled => wasScrolled ? scrollY > 8 : scrollY > 24)
      })
    }
    window.addEventListener('scroll', updateHeader, { passive: true })
    updateHeader()
    return () => {
      window.removeEventListener('scroll', updateHeader)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (
      !window.matchMedia('(any-pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return undefined

    let currentY = window.scrollY
    let velocity = 0
    let frame = 0
    let previousScrollBehavior = ''

    const restoreScrollBehavior = () => {
      document.documentElement.style.scrollBehavior = previousScrollBehavior
    }

    const animateScroll = () => {
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      currentY += velocity

      if (currentY <= 0) {
        currentY = 0
        velocity = 0
      } else if (currentY >= maxScroll) {
        currentY = maxScroll
        velocity = 0
      }

      window.scrollTo(0, currentY)
      velocity *= 0.9

      if (Math.abs(velocity) < 0.35) {
        frame = 0
        restoreScrollBehavior()
        return
      }

      frame = window.requestAnimationFrame(animateScroll)
    }

    const handleWheel = event => {
      if (event.defaultPrevented || event.ctrlKey || !event.deltaY) return
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
      if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable="true"]')) return

      const startY = frame ? currentY : window.scrollY
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      if ((startY === 0 && event.deltaY < 0) || (startY >= maxScroll && event.deltaY > 0)) return

      event.preventDefault()
      if (!frame) {
        currentY = startY
        velocity = 0
        previousScrollBehavior = document.documentElement.style.scrollBehavior
        document.documentElement.style.scrollBehavior = 'auto'
      }
      velocity = Math.max(-36, Math.min(36, velocity + event.deltaY * 0.075))
      if (!frame) frame = window.requestAnimationFrame(animateScroll)
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    return () => {
      window.removeEventListener('wheel', handleWheel)
      if (frame) window.cancelAnimationFrame(frame)
      restoreScrollBehavior()
    }
  }, [])

  useEffect(() => {
    const query = window.matchMedia(COMPACT_VIEW_QUERY)
    const updateViewport = () => setIsCompactViewport(query.matches)
    updateViewport()
    query.addEventListener('change', updateViewport)
    return () => query.removeEventListener('change', updateViewport)
  }, [])

  return (
    <main className="portfolio-page">
      <a className="skip-link" href="#about">Skip to main content</a>
      {showIntro && (
        <div className={`site-intro${isIntroLeaving ? ' is-leaving' : ''}`} aria-hidden="true">
          <div className="site-intro-content">
            <DecryptedText text="<>SHAURYA SINGHAL</>" speed={100} revealDirection="start" className="site-intro-revealed" encryptedClassName="site-intro-encrypted" onComplete={() => setIntroFinished(true)} />
            <svg className="site-intro-loader" viewBox="0 0 200 200" aria-hidden="true">
              <defs><radialGradient id="site-intro-loader-gradient" cx=".66" fx=".66" cy=".3125" fy=".3125" gradientTransform="scale(1.5)"><stop offset="0" stopColor="#70adff" /><stop offset=".3" stopColor="#70adff" stopOpacity=".9" /><stop offset=".6" stopColor="#70adff" stopOpacity=".6" /><stop offset=".8" stopColor="#70adff" stopOpacity=".3" /><stop offset="1" stopColor="#70adff" stopOpacity="0" /></radialGradient></defs>
              <circle transformOrigin="center" fill="none" stroke="url(#site-intro-loader-gradient)" strokeWidth="15" strokeLinecap="round" strokeDasharray="200 1000" strokeDashoffset="0" cx="100" cy="100" r="70"><animateTransform type="rotate" attributeName="transform" calcMode="spline" dur="5s" values="360;0" keyTimes="0;1" keySplines="0 0 1 1" repeatCount="indefinite" /></circle>
              <circle transformOrigin="center" fill="none" opacity=".2" stroke="#70adff" strokeWidth="15" strokeLinecap="round" cx="100" cy="100" r="70" />
            </svg>
          </div>
        </div>
      )}
      {!showIntro && <><ScrollProgress /><ClickSpark /></>}
      <SiteHeader isScrolled={isScrolled} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <div className="particle-scroll-space" aria-hidden="true" />
      <div className="particle-layer" id="particle-field" aria-hidden="true">
        <div className="particle-blend" />
        <Particles className="hero-particles" particleColors={PAGE_PARTICLE_COLORS} particleCount={isCompactViewport ? 1200 : 2500} particleSpread={11} speed={0.1} particleBaseSize={isCompactViewport ? 92 : 66} alphaParticles pixelRatio={1} />
      </div>
      <SiteFooter />
    </main>
  )
}

export default App
