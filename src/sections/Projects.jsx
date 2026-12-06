import GlassProjectCarousel from '../components/ui/GlassProjectCarousel.jsx'
import { projects } from '../data/projects.js'

export default function Projects() {
  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-title">
      <div className="projects-content">
        <h2 id="projects-title" className="animated-gradient-text projects-title"><span className="gradient-overlay" aria-hidden="true" /><span className="text-content"><span className="projects-title-prefix">My</span><span className="projects-title-highlight">Projects</span></span></h2>
        <GlassProjectCarousel projects={projects} className="portfolio-projects" />
      </div>
    </section>
  )
}
