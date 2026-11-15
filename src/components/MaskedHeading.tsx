import React, { useEffect, useRef, useState } from 'react';

interface MaskedHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  className?: string;
  delay?: number;
}

export const MaskedHeading: React.FC<MaskedHeadingProps> = ({
  text,
  as: Component = 'h2',
  className = '',
  delay = 0
}) => {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // If reduced motion is requested, show immediately
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const words = text.split(' ');

  return (
    <Component
      ref={containerRef}
      className={`relative ${className}`}
      aria-label={text}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="flex flex-wrap gap-x-[0.28em] gap-y-1">
        {words.map((word, index) => (
          <span key={index} className="inline-block overflow-hidden py-1">
            <span
              className="inline-block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: isVisible 
                  ? 'translateY(0%) skewY(0deg)' 
                  : 'translateY(115%) skewY(4deg)',
                transitionDelay: `${delay + index * 40}ms`
              }}
            >
              {word}
            </span>
          </span>
        ))}
      </span>
    </Component>
  );
};
