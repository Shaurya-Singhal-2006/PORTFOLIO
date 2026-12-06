import CurvedLoop from '../effects/CurvedLoop.jsx'

export default function SiteFooter() {
  return (
    <footer className="site-footer" aria-label="Portfolio footer">
      <CurvedLoop marqueeText=" SHAURYA SINGHAL ✦" speed={1.2} curveAmount={94} direction="left" interactive className="footer-curved-text" />
      <p className="footer-copyright">© {new Date().getFullYear()} Shaurya Singhal. All rights reserved.</p>
    </footer>
  )
}
