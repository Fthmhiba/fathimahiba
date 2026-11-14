import React, { useEffect, useState } from 'react';

export default function ScrollProgress() {
  const [scale, setScale] = useState(0);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          const doc = document.documentElement;
          const max = doc.scrollHeight - doc.clientHeight;
          setScale(max > 0 ? doc.scrollTop / max : 0);
          ticking = false;
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="progress"
      aria-hidden="true"
      style={{ transform: `scaleX(${scale})` }}
    />
  );
}
