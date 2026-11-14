import React from 'react';
import { experience, education, certifications, additionalInfo } from '../data/portfolioData';

export default function Experience() {
  return (
    <section className="section section-alt" id="experience">
      <div className="container">
        <div className="section-head">
          <p className="kicker mono">Experience</p>
          <h2>Where I've worked</h2>
        </div>

        <ol className="timeline">
          {experience.map((item) => (
            <li key={item.id} className="timeline-item">
              <div className="timeline-when mono">
                <p className="when">{item.period}</p>
                <p className="where">{item.location}</p>
              </div>
              <div className="timeline-what">
                <h3>{item.role} · {item.company}</h3>
                <ul>
                  {item.highlights.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        {/* Credentials, Certifications & Mobility Grid */}
        <div className="credentials-grid mono">
          {/* Education */}
          <div className="credential-card">
            <div className="credential-header">
              <span className="credential-tag">Education</span>
              <span className="credential-date">{education.period}</span>
            </div>
            <p className="credential-title">{education.degree}</p>
            <p className="credential-sub">{education.institution}</p>
          </div>

          {/* Certifications */}
          <div className="credential-card">
            <div className="credential-header">
              <span className="credential-tag">Certifications</span>
              <span className="credential-date">2026</span>
            </div>
            <ul>
              {certifications.map((cert) => (
                <li key={cert.id}>
                  <span>
                    <strong style={{ color: 'var(--cream)' }}>{cert.title}</strong>
                    <br />
                    <small style={{ color: 'var(--faint)' }}>{cert.issuer} · {cert.period}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Availability & Visa */}
          <div className="credential-card">
            <div className="credential-header">
              <span className="credential-tag">Status &amp; Mobility</span>
              <span className="credential-date" style={{ color: 'var(--lime)' }}>Immediate</span>
            </div>
            <ul>
              {additionalInfo.map((info) => (
                <li key={info.id}>
                  <span>
                    <strong style={{ color: 'var(--cream)' }}>{info.label}:</strong> {info.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
