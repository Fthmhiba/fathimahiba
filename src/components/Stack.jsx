import React from 'react';
import { coreStack, alsoWorkedWith } from '../data/portfolioData';

export default function Stack() {
  return (
    <section className="section" id="stack">
      <div className="container">
        <div className="section-head">
          <p className="kicker mono">Core Stack</p>
          <h2>MERN Stack &amp; Laravel for production</h2>
          <p className="section-lede">
            Focused on full-stack JavaScript (MongoDB, Express.js, React, Node.js / Next.js) and Laravel backends for client platforms.
          </p>
        </div>

        <div className="core-stack-grid">
          {coreStack.map((tech) => (
            <div key={tech.id} className="core-stack-card">
              <div className="core-stack-top mono">
                <span className="num">{tech.id}</span>
                <span className="core-stack-focus">{tech.focus}</span>
              </div>
              <h3>{tech.name}</h3>
              <p>{tech.role}</p>
            </div>
          ))}
        </div>

        <div className="also-worked-with">
          <p className="also-label mono">Also worked with</p>
          <div className="also-pills">
            {alsoWorkedWith.map((item) => (
              <span key={item} className="stack-badge">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
