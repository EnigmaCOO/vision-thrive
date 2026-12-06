import React, { useEffect, useRef, useState } from 'react';

interface ReadingRevealProps {
  text: string;
  className?: string;
}

export const ReadingReveal: React.FC<ReadingRevealProps> = ({ text, className = '' }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // Check reduced motion
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setScrollProgress(1);
      return;
    }

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Start when top reaches 80% of window, finish when bottom reaches 35%
      const start = windowHeight * 0.85;
      const end = windowHeight * 0.35;

      const current = rect.top;
      const progress = Math.min(1, Math.max(0, (start - current) / (start - end)));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const words = text.split(' ');

  return (
    <p 
      ref={containerRef} 
      className={`relative select-none text-balance ${className}`}
      aria-label={text}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="flex flex-wrap gap-x-[0.25em] gap-y-1">
        {words.map((word, idx) => {
          const wordThreshold = idx / words.length;
          const isHighlighted = scrollProgress >= wordThreshold;
          return (
            <span
              key={idx}
              className={`transition-colors duration-300 ${
                isHighlighted ? 'text-[var(--ink)]' : 'text-slate-600'
              }`}
            >
              {word}
            </span>
          );
        })}
      </span>
    </p>
  );
};
