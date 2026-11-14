import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';

export default function ContactModal({ isOpen, onClose, onNotify }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    // Compose mailto
    const subject = encodeURIComponent(`Project Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Hi Hiba,\n\n${message}\n\nFrom: ${name} (${email})`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setSubmitted(true);
    onNotify('Opening your email client to send your message!');
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setMessage('');
      onClose();
    }, 1800);
  };

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close dialog"
        >
          ✕
        </button>

        <h3 id="modal-title" className="modal-title">
          Get in Touch
        </h3>
        <p className="modal-desc">
          Have an opportunity or project in the UAE? Send me a quick note.
        </p>

        {submitted ? (
          <div style={{ textAlign: 'center', paddingBlock: '2rem' }}>
            <p style={{ color: 'var(--lime)', fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: 600 }}>
              Message Ready!
            </p>
            <p style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>
              Your email client is opening with your formatted message.
            </p>
          </div>
        ) : (
          <form className="modal-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                className="form-input"
                required
                placeholder="e.g. Sarah Jenkins"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                type="email"
                className="form-input"
                required
                placeholder="e.g. sarah@company.ae"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message or Brief</label>
              <textarea
                id="contact-message"
                className="form-textarea"
                required
                placeholder="Tell me about the role, project, or timeline..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ justifySelf: 'start', marginTop: '0.5rem' }}>
              Send via Email <span className="arrow" aria-hidden="true">→</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
