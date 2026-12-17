import React, { useState, useEffect, useRef } from 'react';
import { projects, projectTechFilters } from '../data/portfolioData';
import ProjectCard from './ProjectCard';

function projectMatchesFilter(project, filter) {
  if (!filter || filter.id === 'All') return true;
  return project.tags.some((tag) => filter.tags.includes(tag.toLowerCase()));
}

export default function Work() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const sectionRef = useRef(null);
  const orbRef = useRef(null);

  const activeFilter =
    projectTechFilters.find((f) => f.id === selectedFilter) || projectTechFilters[0];

  const filteredProjects = projects.filter((p) =>
    projectMatchesFilter(p, activeFilter)
  );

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

        {/* Interactive technology stack filters */}
        <div className="work-filters" role="tablist" aria-label="Filter projects by technology">
          {projectTechFilters.map((filter) => {
            const count =
              filter.id === 'All'
                ? projects.length
                : projects.filter((p) => projectMatchesFilter(p, filter)).length;

            if (count === 0) return null;

            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={selectedFilter === filter.id}
                className={`filter-btn ${selectedFilter === filter.id ? 'active' : ''}`}
                onClick={() => setSelectedFilter(filter.id)}
              >
                <span>{filter.label}</span>
                <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="projects-list">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              total={filteredProjects.length}
              isFlip={index % 2 === 1}
              activeFilterTags={activeFilter.tags}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
