import React from 'react';
import { clientLogos, testimonials } from '../data/portfolioData';

export default function Testimonials() {
  return (
    <section className="section section-testimonials" id="clients">
      <div className="container">
        <div className="section-head">
          <p className="kicker mono">Clients &amp; Feedback</p>
          <h2>Trusted across GCC &amp; UK builds</h2>
          <p className="section-lede">
            Platforms shipped in close collaboration with founders, operations teams, and agency leads.
          </p>
        </div>

        {/* Client Roster Strip */}
        <div className="client-logos-bar" aria-label="Clients delivered">
          {clientLogos.map((client) => (
            <div key={client.name} className="client-logo-item">
              <span className="client-logo-name">{client.name}</span>
              <span className="client-logo-sector mono">{client.sector}</span>
            </div>
          ))}
        </div>

        {/* Client & Stakeholder Testimonials */}
        <div className="testimonials-grid">
          {testimonials.map((item) => (
            <blockquote key={item.id} className="testimonial-card">
              <p className="testimonial-quote">“{item.quote}”</p>
              <footer className="testimonial-footer">
                <div>
                  <cite className="testimonial-author">{item.author}</cite>
                  <p className="testimonial-company mono">{item.company}</p>
                </div>
                <span className="testimonial-project mono">{item.project}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
