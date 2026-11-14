import React from 'react';
import { personalInfo } from '../data/portfolioData';

export default function Contact({ onOpenModal, onNotify }) {
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      onNotify('Email copied to clipboard! (hibavalassery@gmail.com)');
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  return (
    <section className="section-contact" id="contact">
      <div className="container">
        <p className="kicker mono">Contact</p>
        <h2 className="contact-title">
          Let's build<br />
          <span className="outline">something.</span>
        </h2>
        <p className="contact-lede">
          Based in Dubai, UAE on a visit visa and available immediately. Open to full-stack &amp; MERN roles, engineering contracts, and opportunities across the UAE and GCC region. Email is the fastest way to reach me.
        </p>

        <div className="contact-action-row">
          <a
            className="btn btn-primary btn-big"
            href={`mailto:${personalInfo.email}`}
          >
            {personalInfo.email}
          </a>

          <button
            type="button"
            className="copy-btn"
            onClick={handleCopyEmail}
            title="Copy email to clipboard"
          >
            <span>📋</span> Copy email
          </button>

          <button
            type="button"
            className="btn btn-ghost"
            onClick={onOpenModal}
          >
            Quick message
          </button>
        </div>

        <ul className="contact-links mono">
          <li>
            <a href={`tel:${personalInfo.phoneRaw}`}>
              Phone — {personalInfo.phone} <span>↗</span>
            </a>
          </li>
          <li>
            <a href={personalInfo.whatsappUrl} target="_blank" rel="noopener noreferrer">
              WhatsApp <span>↗</span>
            </a>
          </li>
          <li>
            <a href={personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer">
              LinkedIn <span>↗</span>
            </a>
          </li>
          <li>
            <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub <span>↗</span>
            </a>
          </li>
          <li>
            <a
              href={personalInfo.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Fathima_Hiba_Full_Stack_Developer_CV.pdf"
            >
              Download CV — PDF <span>↗</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
