import React, { useState, useEffect, useRef } from 'react';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onOpenContact }) {
  const fullText = personalInfo.kicker;
  const [typedText, setTypedText] = useState('');
  const [isTypingDone, setIsTypingDone] = useState(false);
  const [count, setCount] = useState(0);
  const countRef = useRef(null);

  // Typewriter effect
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index++;
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
      } else {
        setIsTypingDone(true);
        clearInterval(interval);
      }
    }, 28);

    return () => clearInterval(interval);
  }, [fullText]);

  // Count-up animation for stats
  useEffect(() => {
    const el = countRef.current;
    if (!el) return;

    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            started = true;
            const target = personalInfo.stats[0]?.count || 15;
            const duration = 1000;
            const startTime = performance.now();

            const step = (now) => {
              const progress = Math.min((now - startTime) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setCount(Math.round(eased * target));
              if (progress < 1) {
                requestAnimationFrame(step);
              }
            };
            requestAnimationFrame(step);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Magnetic button hover effect
  const handleButtonMouseMove = (e) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    btn.style.transform = `translate(${x * 6}px, ${y * 5 - 2}px)`;
  };

  const handleButtonMouseLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section className="hero" id="top">
      <div className="container">
        <p className="hero-kicker mono">
          <span className={`type ${isTypingDone ? 'done' : ''}`}>{typedText}</span>
          <span className="caret" aria-hidden="true" />
        </p>

        <h1 className="hero-title">
          Fathima<br />
          <span className="outline">Hiba</span> V
        </h1>

        <div className="hero-row">
          <p className="hero-lede">
            {personalInfo.lede}
          </p>

          <ul className="hero-facts mono" ref={countRef}>
            <li>
              <span className="count">{count}+</span> {personalInfo.stats[0]?.label || 'client projects delivered'}
            </li>
            <li>{personalInfo.stats[1]?.text || '2+ years professional experience'}</li>
            <li>{personalInfo.stats[2]?.text || 'Available immediately · Relocation & remote'}</li>
          </ul>
        </div>

        <div className="hero-actions">
          <a
            className="btn btn-primary"
            href="#work"
            onMouseMove={handleButtonMouseMove}
            onMouseLeave={handleButtonMouseLeave}
          >
            View selected work <span className="arrow" aria-hidden="true">↓</span>
          </a>
          <a
            className="btn btn-whatsapp btn-arrow-right"
            href={`${personalInfo.whatsappUrl}?text=${encodeURIComponent(
              'Hi Hiba, I saw your portfolio and would like to book a quick call!'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove={handleButtonMouseMove}
            onMouseLeave={handleButtonMouseLeave}
          >
            WhatsApp / Book a call <span className="arrow" aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onOpenContact}
            onMouseMove={handleButtonMouseMove}
            onMouseLeave={handleButtonMouseLeave}
          >
            Email me
          </button>
        </div>
      </div>
    </section>
  );
}
