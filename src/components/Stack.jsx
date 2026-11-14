import React from 'react';
import { stackCategories } from '../data/portfolioData';

export default function Stack() {
  return (
    <section className="section" id="stack">
      <div className="container">
        <div className="section-head">
          <p className="kicker mono">Stack</p>
          <h2>The stack I ship with</h2>
        </div>

        <div className="stack-grid">
          {stackCategories.map((card) => (
            <div key={card.id} className="stack-card">
              <h3>
                <span className="mono num">{card.id}</span> {card.title}
              </h3>
              <p>{card.summary}</p>
              <div className="stack-badges">
                {card.skills.map((skill) => (
                  <span key={skill} className="stack-badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
