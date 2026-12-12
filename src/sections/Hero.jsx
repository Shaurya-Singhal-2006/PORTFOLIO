import HeroSection from './HeroSection.jsx'
import ShinyText from '../components/effects/ShinyText.jsx'
import TextPressure from '../components/effects/TextPressure.jsx'
import heroAnimation from '../assets/images/about/hero-animation.webp'
import heroFallback from '../assets/images/about/hero-section-video.gif'
import heroPoster from '../assets/images/about/hero-poster.png'
import cvFile from '../../Shaurya_Singhal_CV.pdf'

export default function Hero() {
  return (
    <HeroSection mediaSrc={heroAnimation} fallbackSrc={heroFallback} posterSrc={heroPoster} blurAmount="1px">
      <div className="hero-wordmark">
        <TextPressure text="Hello!" className="hero-wordmark-text" minFontSize={20} textColor="#f5f3f1" width={false} weight italic={false} />
        <h1 className="hero-mobile-title">Shaurya Singhal</h1>
        <p className="hero-intro">
          <span className="hero-intro-line">I am <ShinyText text="Shaurya Singhal" speed={3.4} color="#70adff" shineColor="#e6f2ff" />, a <strong>B.Tech CSE</strong> student</span>
          <span className="hero-intro-line">specializing in <ShinyText text="Data Science" speed={3.4} color="#70adff" shineColor="#e6f2ff" />,</span>
          <span className="hero-intro-line">focused on turning <strong>ideas</strong> into <ShinyText text="solutions" speed={3.4} color="#70adff" shineColor="#e6f2ff" /> that actually <ShinyText text="help people" speed={3.4} color="#70adff" shineColor="#e6f2ff" />.</span>
        </p>
        <p className="hero-mobile-intro">
          <span className="hero-mobile-role">Computer Science · Data Science</span>
          A B.Tech CSE student building thoughtful projects and practical solutions that help people.
        </p>
        <div className="hero-actions" aria-label="Portfolio actions">
          <a className="hero-action hero-action-primary" href="#projects">Explore Projects <span aria-hidden="true">→</span></a>
          <a className="hero-action hero-action-secondary" href={cvFile} download="Shaurya_Singhal_CV.pdf">Download CV <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <a className="scroll-cue" href="#about"><span>Scroll Down</span><span className="scroll-mouse" aria-hidden="true"><span /></span></a>
    </HeroSection>
  )
}
