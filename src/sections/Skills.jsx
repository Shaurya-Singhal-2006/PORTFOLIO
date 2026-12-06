import ShinyText from '../components/effects/ShinyText.jsx'
import SkillsAccordion from '../components/ui/SkillsAccordion.jsx'
import { skills } from '../data/skills.js'

export default function Skills() {
  return (
    <section className="skills-section" id="skills" aria-labelledby="skills-title">
      <div className="skills-content">
        <h2 id="skills-title" className="about-title"><span className="skills-title-prefix">My </span><ShinyText text="Skills" speed={3.4} delay={0.5} color="#70adff" shineColor="#e6f2ff" /></h2>
        <SkillsAccordion items={skills} className="skills-accordion" defaultIndex={0} accentColor="#79b2ff" overlayColor="transparent" textColor="#f5f8ff" height={480} gap={12} radius={18} expandRatio={0.55} duration={0.55} trigger="hover" />
      </div>
    </section>
  )
}
