import MagicBento from '../components/ui/MagicBento.jsx'
import ShinyText from '../components/effects/ShinyText.jsx'

const CURRENT_ROLE = ['Currently serving as a Technical Member at UPES Open Community']
const ACHIEVEMENTS = ['Applied for 3 Patents']

export default function About() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-content">
        <h2 id="about-title" className="about-title">About <ShinyText text="Me" speed={3.4} delay={0.5} color="#70adff" shineColor="#e6f2ff" /></h2>
        <MagicBento learningItems={CURRENT_ROLE} achievements={ACHIEVEMENTS} glowColor="37, 99, 235" spotlightRadius={260} particleCount={8} enableTilt enableMagnetism={false} clickEffect />
      </div>
    </section>
  )
}
