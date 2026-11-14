import React, { useState, useEffect, useRef } from 'react';
import { personalInfo } from '../data/portfolioData';

export default function FloatingChatty({ onOpenContact, onNotify }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showTeaser, setShowTeaser] = useState(false);
  const [copied, setCopied] = useState(false);
  const chattyRef = useRef(null);

  // Show a gentle teaser tooltip after 2.5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTeaser(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (chattyRef.current && !chattyRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const toggleOpen = () => {
    setIsOpen((prev) => !prev);
    setShowTeaser(false);
  };

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.phone);
      setCopied(true);
      if (onNotify) {
        onNotify(`Phone number copied to clipboard! (${personalInfo.phone})`);
      }
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `tel:${personalInfo.phoneRaw}`;
    }
  };

  const whatsappMessage = encodeURIComponent(
    'Hi Hiba, I saw your portfolio and would like to connect about an opportunity!'
  );
  const fullWhatsappUrl = `${personalInfo.whatsappUrl}?text=${whatsappMessage}`;

  return (
    <aside
      className="floating-chatty-container"
      ref={chattyRef}
      aria-label="Quick contact chatty widget"
    >
      {/* Floating Teaser Greeting Bubble */}
      {showTeaser && !isOpen && (
        <div
          className="chatty-teaser"
          onClick={() => {
            setIsOpen(true);
            setShowTeaser(false);
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              setIsOpen(true);
              setShowTeaser(false);
            }
          }}
        >
          <span className="chatty-teaser-pulse" aria-hidden="true" />
          <div className="chatty-teaser-text">
            <strong>Let's connect! 👋</strong>
            <span>Chat on WhatsApp or Call</span>
          </div>
          <button
            type="button"
            className="chatty-teaser-close"
            onClick={(e) => {
              e.stopPropagation();
              setShowTeaser(false);
            }}
            aria-label="Dismiss greeting"
          >
            ✕
          </button>
        </div>
      )}

      {/* Expandable Chatty Card Window */}
      {isOpen && (
        <div
          className="chatty-card"
          role="dialog"
          aria-modal="false"
          aria-labelledby="chatty-heading"
        >
          {/* Header */}
          <div className="chatty-header">
            <div className="chatty-profile">
              <div className="chatty-avatar">
                <span>FH</span>
                <span className="chatty-online-beacon" title="Online & Available" />
              </div>
              <div className="chatty-profile-info">
                <h4 id="chatty-heading" className="chatty-title">
                  {personalInfo.name}
                </h4>
                <p className="chatty-subtitle">
                  <span className="chatty-live-dot" /> Available immediately · Dubai
                </p>
              </div>
            </div>
            <button
              type="button"
              className="chatty-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatty widget"
            >
              ✕
            </button>
          </div>

          {/* Chat Message Bubble & Action List */}
          <div className="chatty-body">
            <div className="chatty-bubble">
              <p>
                Hi there! 👋 Open to Full-Stack &amp; MERN opportunities, client projects, and contracts across the UAE &amp; GCC.
              </p>
              <p className="chatty-bubble-prompt">
                Reach me directly via <strong>WhatsApp</strong> or <strong>Direct Call</strong>:
              </p>
              <span className="chatty-bubble-time mono">Typically replies in &lt; 15 mins</span>
            </div>

            {/* Quick Contact Buttons */}
            <div className="chatty-actions">
              {/* WhatsApp Action Button */}
              <a
                href={fullWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="chatty-action-btn chatty-btn-whatsapp"
                onClick={() => {
                  if (onNotify) onNotify('Opening WhatsApp chat...');
                }}
              >
                <div className="chatty-btn-icon-wrap whatsapp-wrap">
                  <svg
                    viewBox="0 0 24 24"
                    className="chatty-icon"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.888 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div className="chatty-btn-meta">
                  <span className="chatty-btn-title">Chat on WhatsApp</span>
                  <span className="chatty-btn-detail mono">+971 55 756 2282</span>
                </div>
                <span className="chatty-btn-arrow" aria-hidden="true">↗</span>
              </a>

              {/* Direct Phone Call Button */}
              <a
                href={`tel:${personalInfo.phoneRaw}`}
                className="chatty-action-btn chatty-btn-call"
                onClick={() => {
                  if (onNotify) onNotify(`Calling ${personalInfo.phone}...`);
                }}
              >
                <div className="chatty-btn-icon-wrap call-wrap">
                  <svg
                    viewBox="0 0 24 24"
                    className="chatty-icon"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div className="chatty-btn-meta">
                  <span className="chatty-btn-title">Direct Phone Call</span>
                  <span className="chatty-btn-detail mono">{personalInfo.phone}</span>
                </div>
                <span className="chatty-btn-arrow" aria-hidden="true">📞</span>
              </a>
            </div>

            {/* Micro toolbar: Copy number & Quick note */}
            <div className="chatty-toolbar">
              <button
                type="button"
                className="chatty-mini-btn"
                onClick={handleCopyNumber}
                title="Copy phone number to clipboard"
              >
                {copied ? (
                  <>
                    <span style={{ color: 'var(--lime)' }}>✓</span>
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <svg
                      viewBox="0 0 24 24"
                      width="13"
                      height="13"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    <span>Copy number</span>
                  </>
                )}
              </button>

              {onOpenContact && (
                <button
                  type="button"
                  className="chatty-mini-btn"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenContact();
                  }}
                  title="Send message via contact form"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="13"
                    height="13"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <span>Quick note</span>
                </button>
              )}

              <a
                href={personalInfo.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Fathima_Hiba_Full_Stack_Developer_CV.pdf"
                className="chatty-mini-btn"
                title="Download CV (PDF)"
                onClick={() => {
                  if (onNotify) onNotify('Downloading CV...');
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>CV (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <div className="chatty-trigger-wrapper">
        <button
          type="button"
          className={`chatty-trigger ${isOpen ? 'active' : ''}`}
          onClick={toggleOpen}
          aria-expanded={isOpen}
          aria-label={
            isOpen
              ? 'Close contact options'
              : 'Open WhatsApp and Direct Call contact options'
          }
        >
          {isOpen ? (
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <>
              <span className="chatty-beacon" aria-hidden="true" />
              <div className="chatty-trigger-icons" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="trigger-chat-icon"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </div>
              <span className="chatty-trigger-label mono">Chat</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}

