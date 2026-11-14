import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';

export default function Navbar({ onOpenContact }) {
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 320 && currentY > lastY) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastY = currentY;

      // Active section detection
      const sections = ['work', 'experience', 'stack', 'contact'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(id);
            break;
          }
        }
      }
      if (currentY < 200) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    setMobileMenuOpen(false);
    if (targetId === 'top') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className={`site-header ${hidden ? 'header--hidden' : ''}`}>
        <div className="container header-inner">
          <a
            className="brand"
            href="#top"
            onClick={(e) => handleNavClick(e, 'top')}
            aria-label="Fathima Hiba home"
          >
            Hiba<span className="brand-dot">.</span>dev
          </a>

          <nav className="site-nav" aria-label="Primary">
            <a
              href="#work"
              className={activeSection === 'work' ? 'active' : ''}
              onClick={(e) => handleNavClick(e, 'work')}
            >
              Work
            </a>
            <a
              href="#experience"
              className={activeSection === 'experience' ? 'active' : ''}
              onClick={(e) => handleNavClick(e, 'experience')}
            >
              Experience
            </a>
            <a
              href="#stack"
              className={activeSection === 'stack' ? 'active' : ''}
              onClick={(e) => handleNavClick(e, 'stack')}
            >
              Stack
            </a>
            <a
              href="#contact"
              className={activeSection === 'contact' ? 'active' : ''}
              onClick={(e) => handleNavClick(e, 'contact')}
            >
              Contact
            </a>
            <a
              href={personalInfo.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Fathima_Hiba_Full_Stack_Developer_CV.pdf"
              title="Download CV"
            >
              CV ↗
            </a>
          </nav>

          <div className="header-right">
            <button
              type="button"
              className="status-pill"
              onClick={onOpenContact}
              title="Click to get in touch"
              aria-label="Available for work - Click to get in touch"
            >
              <span className="pulse" aria-hidden="true" />
              Available
            </button>

            <button
              type="button"
              className={`mobile-toggle ${mobileMenuOpen ? 'is-open' : ''}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <a href="#work" onClick={(e) => handleNavClick(e, 'work')}>Work</a>
        <a href="#experience" onClick={(e) => handleNavClick(e, 'experience')}>Experience</a>
        <a href="#stack" onClick={(e) => handleNavClick(e, 'stack')}>Stack</a>
        <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Contact</a>
        <a
          href={personalInfo.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          download="Fathima_Hiba_Full_Stack_Developer_CV.pdf"
          style={{ color: 'var(--lime)' }}
        >
          Download CV (PDF) ↗
        </a>
        <button
          type="button"
          className="btn btn-primary"
          style={{ marginTop: '0.5rem', justifyContent: 'center' }}
          onClick={() => {
            setMobileMenuOpen(false);
            onOpenContact();
          }}
        >
          Get in touch
        </button>
      </div>
    </>
  );
}
