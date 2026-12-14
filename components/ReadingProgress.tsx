'use client';

import {useEffect, useState} from 'react';

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    window.addEventListener('scroll', updateProgress, {passive: true});
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="sticky top-16 z-30 h-0.5 w-full bg-slate-200"
    >
      <div
        className="h-full bg-sky-800 transition-[width] duration-100"
        style={{width: `${progress}%`}}
      />
    </div>
  );
}
