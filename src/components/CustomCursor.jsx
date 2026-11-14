import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    // Check for reduced motion and touch devices
    const isTouch = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isTouch || prefersReducedMotion) {
      return;
    }

    document.documentElement.classList.add('cursor-on');

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let ringScale = 1;
    let currentRingScale = 1;
    let dotScale = 1;
    let currentDotScale = 1;
    let isHidden = false;
    let animId;

    const onPointerMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (ringX < -50) {
        ringX = mouseX;
        ringY = mouseY;
      }
      if (isHidden) {
        isHidden = false;
        dot.classList.remove('cursor-hidden');
        ring.classList.remove('cursor-hidden');
      }
    };

    const onMouseLeave = () => {
      isHidden = true;
      dot.classList.add('cursor-hidden');
      ring.classList.add('cursor-hidden');
    };

    const onMouseEnter = () => {
      isHidden = false;
      dot.classList.remove('cursor-hidden');
      ring.classList.remove('cursor-hidden');
    };

    const onPointerOver = (e) => {
      const target = e.target;
      const hit = target && (target.closest('a, button, .project-shot, .status-pill, .filter-btn, input, textarea'));
      if (hit) {
        ring.classList.add('is-active');
        ringScale = 1.6;
        dotScale = 0.4;
      } else {
        ring.classList.remove('is-active');
        ringScale = 1;
        dotScale = 1;
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('pointerover', onPointerOver, { passive: true });

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      currentRingScale += (ringScale - currentRingScale) * 0.18;
      currentDotScale += (dotScale - currentDotScale) * 0.25;

      dot.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0) scale(${currentDotScale})`;
      ring.style.transform = `translate3d(${ringX - 19}px, ${ringY - 19}px, 0) scale(${currentRingScale})`;

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove('cursor-on');
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('pointerover', onPointerOver);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
