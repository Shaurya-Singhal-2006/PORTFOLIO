import { useRef, useEffect, useState } from 'react';
import sortnestPreview from '../assets/sortnest-preview.png';
import lendLoopPreview from '../assets/lendloop-preview.png';
import forkRepoAutoFetchPreview from '../assets/fork-repo-auto-fetch-preview.png';
import './GlassProjectCarousel.css';

const DEFAULT_PROJECTS = [
  {
    title: 'SORTNEST',
    description: 'A local PowerShell tool that sorts loose Downloads files and folders into tidy categories, with preview and undo.',
    image: sortnestPreview,
    repoLink: 'https://github.com/Shaurya-Singhal-2006/SortNest'
  },
  {
    title: 'FORK SYNC',
    description: 'Generate a GitHub Actions workflow to sync your fork with upstream, on a schedule or on demand. Choose the source repository and branch.',
    image: forkRepoAutoFetchPreview,
    demoLink: 'https://shaurya-singhal-2006.github.io/FORK-REPO-AUTO-FETCH/',
    repoLink: 'https://github.com/Shaurya-Singhal-2006/FORK-REPO-AUTO-FETCH'
  },
  {
    title: 'LENDLOOP',
    description: 'A community lending app for apartments, hostels, offices, and colleges. Share items, borrow from neighbours, or post requests on a Wanted board.',
    image: lendLoopPreview,
    status: 'In progress'
  }
];

export const GlassProjectCarousel = ({
  projects = DEFAULT_PROJECTS,
  className = ''
}) => {
  // Track the horizontal gallery and disable arrows at either end.
  const containerRef = useRef(null);
  
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(Math.ceil(scrollLeft + clientWidth) < scrollWidth - 1);
    }
  };

  useEffect(() => {
    checkScroll();
    
    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScroll);
      window.addEventListener('resize', checkScroll);
    }
    
    return () => {
      if (container) {
        container.removeEventListener('scroll', checkScroll);
        window.removeEventListener('resize', checkScroll);
      }
    };
  }, [projects]);

  const handleCardMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  const scroll = (direction) => {
    // Move by one card plus the space between cards.
    if (containerRef.current) {
      const firstCard = containerRef.current.querySelector('.glass-card');
      const scrollAmount = (firstCard?.getBoundingClientRect().width ?? 344) + 20;
      const distance = direction === 'left' ? -scrollAmount : scrollAmount;
      containerRef.current.scrollBy({ left: distance, behavior: 'smooth' });
    }
  };

  return (
    <div className={`glass-carousel-wrapper ${className}`}>
      <div ref={containerRef} className="glass-carousel-container" role="region" aria-label="Project gallery">
        {projects.map((project, i) => (
          <article
            key={i}
            className="glass-card"
            onMouseMove={handleCardMove}
          >
            <div className="glass-img-wrapper">
              {project.image ? (
                <img className="glass-project-image" src={project.image} alt={`${project.title} preview`} loading="lazy" />
              ) : (
                <div className="glass-photo-placeholder">
                  <span>PROJECT {String(i + 1).padStart(2, '0')}</span>
                </div>
              )}
              {project.status && <span className="glass-project-status">{project.status}</span>}
            </div>

            <footer className="glass-info">
              <h3 className="glass-title">{project.title}</h3>
              <p className="glass-description" title={project.description}>
                {project.description}
              </p>
              <div className="glass-card-actions">
                {project.repoLink && (
                  <a className="glass-btn" href={project.repoLink} target="_blank" rel="noreferrer">
                    GitHub repo
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                )}
                {project.demoLink && (
                  <a className="glass-btn glass-btn--primary" href={project.demoLink} target="_blank" rel="noreferrer">
                    Live app
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                )}
                {!project.demoLink && !project.repoLink && (
                  <button className="glass-btn" type="button" disabled>
                    {project.status === 'In progress' ? 'In progress' : 'Demo link coming soon'}
                  </button>
                )}
              </div>
            </footer>
          </article>
        ))}
      </div>

      <div className="glass-carousel-controls">
        <button 
          className="glass-nav-btn" 
          onClick={() => scroll('left')} 
          aria-label="Scroll left"
          disabled={!canScrollLeft}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <button 
          className="glass-nav-btn" 
          onClick={() => scroll('right')} 
          aria-label="Scroll right"
          disabled={!canScrollRight}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default GlassProjectCarousel;
