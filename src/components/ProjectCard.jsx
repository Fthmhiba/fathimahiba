import React, { useRef, useEffect } from 'react';

export default function ProjectCard({ project, index = 0, total = 6, isFlip, activeFilterTags = [] }) {
  const cardRef = useRef(null);
  const shotRef = useRef(null);
  const bgNumRef = useRef(null);

  // 3D Pointer perspective tilt on the image card
  const handlePointerMove = (e) => {
    const shot = shotRef.current;
    if (!shot) return;
    const rect = shot.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    shot.style.transform = `rotateX(${-py * 6}deg) rotateY(${px * 8}deg) translateZ(8px)`;
  };

  const handlePointerLeave = () => {
    const shot = shotRef.current;
    if (shot) {
      shot.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0px)';
    }
  };

  // Sticky Stacking Parallax & Inner Image Parallax
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let ticking = false;

    const updateParallax = () => {
      const card = cardRef.current;
      if (!card) {
        ticking = false;
        return;
      }

      const rect = card.getBoundingClientRect();
      const windowH = window.innerHeight;
      const isMobile = window.innerWidth <= 900;
      const stickyTop = isMobile ? 75 : (90 + index * 16);
      const distPastSticky = stickyTop - rect.top;

      // 1. Sticky Card Depth Parallax (scales down & dims as next card stacks over it)
      if (distPastSticky > 0) {
        const maxCoverage = windowH * 0.75;
        const stackProgress = Math.min(distPastSticky / maxCoverage, 1);
        const scale = 1 - stackProgress * 0.075; // 1 down to 0.925
        const brightness = 1 - stackProgress * 0.35; // 1 down to 0.65
        const tuckY = stackProgress * -10;

        card.style.transform = `scale(${scale.toFixed(4)}) translateY(${tuckY.toFixed(1)}px)`;
        card.style.filter = `brightness(${brightness.toFixed(3)})`;
      } else {
        card.style.transform = 'none';
        card.style.filter = 'none';
      }

      // 2. Inner Image Parallax (continuous glide inside frame as card travels)
      if (rect.bottom > -100 && rect.top < windowH + 100) {
        const totalDist = windowH + rect.height;
        const scrollProgress = (windowH - rect.top) / totalDist;
        const centerFactor = Math.max(-1, Math.min(1, (scrollProgress - 0.5) * 2));

        if (bgNumRef.current) {
          const numY = centerFactor * -42;
          bgNumRef.current.style.transform = `translate3d(0, ${numY.toFixed(1)}px, 0)`;
        }
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [index, total]);

  return (
    <article
      className={`project ${isFlip ? 'flip' : ''}`}
      ref={cardRef}
      style={{
        top: `calc(90px + ${index * 16}px)`,
        zIndex: index + 1,
      }}
    >
      {/* Background Watermark Numeral */}
      <div className="project-parallax-number mono" ref={bgNumRef} aria-hidden="true">
        {project.id}
      </div>

      {/* Project Screenshot Showcase Window */}
      <a
        ref={shotRef}
        className="project-shot"
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label={`Visit ${project.title} website (opens in new tab)`}
      >
        <div className="project-shot-parallax">
          <img
            src={project.image}
            alt={`${project.title} website screenshot`}
            loading="lazy"
            decoding="async"
            width="1440"
            height="900"
          />
        </div>
        <span className="visit mono">
          Visit site <span className="arrow" aria-hidden="true">↗</span>
        </span>
      </a>

      {/* Project Information */}
      <div className="project-body">
        <p className="project-index mono">{project.tagline}</p>
        <h3>
          <a href={project.url} target="_blank" rel="noopener noreferrer">
            {project.title}
          </a>
        </h3>
        <p>{project.description}</p>
        {project.outcome && (
          <p className="project-outcome mono">
            <span className="outcome-dot" aria-hidden="true">↗</span>
            <span>{project.outcome}</span>
          </p>
        )}
        <div className="project-tags">
          {project.tags.map((tag) => {
            const isActive = activeFilterTags.includes(tag.toLowerCase());
            return (
              <span key={tag} className={isActive ? 'active' : undefined}>
                {tag}
              </span>
            );
          })}
        </div>
      </div>
    </article>
  );
}
