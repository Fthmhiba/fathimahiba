import React from 'react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner mono">
        <p>© 2026 Fathima Hiba V — Dubai, UAE</p>
        <nav aria-label="Footer">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
          <button
            type="button"
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
          >
            ↑ Top
          </button>
        </nav>
      </div>
    </footer>
  );
}
