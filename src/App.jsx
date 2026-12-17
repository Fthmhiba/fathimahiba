import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Work from './components/Work';
import Testimonials from './components/Testimonials';
import Experience from './components/Experience';
import Stack from './components/Stack';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import ContactModal from './components/ContactModal';
import Toast from './components/Toast';
import FloatingChatty from './components/FloatingChatty';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  const addToast = (message) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  // Scroll reveal setup
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) return;

    const elements = document.querySelectorAll('.timeline-item, .core-stack-card, .testimonial-card');
    elements.forEach((el) => el.classList.add('reveal'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -50px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    // Fallback timer
    const timer = setTimeout(() => {
      elements.forEach((el) => el.classList.add('in'));
    }, 2500);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <ScrollProgress />
      <CustomCursor />
      <a className="skip" href="#main">
        Skip to content
      </a>

      <Navbar onOpenContact={() => setIsModalOpen(true)} />

      <main id="main">
        <Hero onOpenContact={() => setIsModalOpen(true)} />
        <Marquee />
        <Work />
        <Testimonials />
        <Experience />
        <Stack />
        <Contact
          onOpenModal={() => setIsModalOpen(true)}
          onNotify={addToast}
        />
      </main>

      <Footer />

      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onNotify={addToast}
      />

      <FloatingChatty
        onOpenContact={() => setIsModalOpen(true)}
        onNotify={addToast}
      />

      <Toast toasts={toasts} />
    </>
  );
}
