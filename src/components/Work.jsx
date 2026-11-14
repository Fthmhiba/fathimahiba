import React, { useState, useEffect, useRef } from 'react';
import { projects } from '../data/portfolioData';
import ProjectCard from './ProjectCard';

export default function Work() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const sectionRef = useRef(null);
  const orbRef = useRef(null);

  const categories = ['All', 'Commerce', 'Logistics', 'Assistive Tech', 'Systems', 'Corporate', 'Government'];

  const filteredProjects = selectedFilter === 'All'
    ? projects
    : projects.filter((p) => p.category.toLowerCase() === selectedFilter.toLowerCase());

  // Background ambient parallax glow
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          if (sectionRef.current && orbRef.current) {
            const rect = sectionRef.current.getBoundingClientRect();
            const windowH = window.innerHeight;
            if (rect.bottom > 0 && rect.top < windowH) {
              const progress = (windowH - rect.top) / (windowH + rect.height);
              const orbY = (progress - 0.5) * 140;
              orbRef.current.style.transform = `translate3d(0, ${orbY.toFixed(1)}px, 0)`;
            }
          }
          ticking = false;
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="section section-work" id="work" ref={sectionRef}>
      <div className="work-ambient-orb" ref={orbRef} aria-hidden="true" />
      <div className="container">
        <div className="section-head">
          <p className="kicker mono">Selected work</p>
          <h2>Live platforms, built for real clients</h2>
          <p className="section-lede">
            Production platforms delivered for businesses across the UK, UAE, KSA, Qatar, and wider GCC — built with modern full-stack architectures from database schemas to responsive front-ends.
          </p>
        </div>

        {/* Interactive category filters */}
        <div className="work-filters" role="tablist" aria-label="Project filter categories">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedFilter === cat}
              className={`filter-btn ${selectedFilter === cat ? 'active' : ''}`}
              onClick={() => setSelectedFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects-list">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              total={filteredProjects.length}
              isFlip={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
