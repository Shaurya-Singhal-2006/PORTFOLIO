import shauryaLogo from '../../assets/icons/shaurya-logo.svg'

export default function SiteHeader({ isScrolled }) {
  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <a className="site-name" href="#home" aria-label="Shaurya Singhal, home"><img className="site-logo" src={shauryaLogo} alt="" /><span>Shaurya</span></a>
      <nav className="site-nav" aria-label="Main navigation"><a className="home-link" href="#home">Home</a><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a></nav>
    </header>
  )
}
