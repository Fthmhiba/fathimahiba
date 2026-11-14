import React from 'react';
import { marqueeTechnologies } from '../data/portfolioData';

export default function Marquee() {
  return (
    <div className="marquee" aria-label="Technologies I work with">
      <div className="marquee-track">
        {marqueeTechnologies.map((tech, i) => (
          <React.Fragment key={`marquee-1-${i}`}>
            <span>{tech}</span>
            <i aria-hidden="true">✦</i>
          </React.Fragment>
        ))}
        {marqueeTechnologies.map((tech, i) => (
          <React.Fragment key={`marquee-2-${i}`}>
            <span>{tech}</span>
            <i aria-hidden="true">✦</i>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
