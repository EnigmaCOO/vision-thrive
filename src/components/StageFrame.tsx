import React from 'react';
import { EASE_OUT_EXPO, DURATION, useParallax, useReveal, useReducedMotion } from '../motion';

interface StageFrameProps {
  children: React.ReactNode;
  className?: string;
  reveal?: boolean;
  delayMs?: number;
}

/**
 * Architectural staging frame for featured media captures.
 * Uses CSS framing and reveal timing anchored to src/motion/index.ts.
 */
export const StageFrame: React.FC<StageFrameProps> = ({
  children,
  className = '',
  reveal = true,
  delayMs = 0
}) => {
  const { ref, shown } = useReveal<HTMLDivElement>({ threshold: 0.08 });
  const reduced = useReducedMotion();
  const isVisible = !reveal || reduced || shown;

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${DURATION.slow}ms`,
        transitionTimingFunction: EASE_OUT_EXPO,
        transitionDelay: reduced ? '0ms' : `${delayMs}ms`
      }}
      className={`relative bg-[#021F26] border border-white/15 overflow-hidden transition-[opacity,transform] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
      {/* Subtle architectural corner markers */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t border-l border-[#F5CA12]/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#F5CA12]/50"
      />
    </div>
  );
};

interface StageFloatProps {
  children?: React.ReactNode;
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  parallax?: number;
  strength?: number;
  className?: string;
}

/**
 * Scroll-linked vertical float wrapper for layered captures.
 * Returns 0px offset automatically under prefers-reduced-motion.
 */
export const StageFloat: React.FC<StageFloatProps> = ({
  children,
  src,
  alt = '',
  width,
  height,
  parallax,
  strength = 18,
  className = 'relative'
}) => {
  const effectiveStrength = parallax ?? strength;
  const { ref, offset } = useParallax<HTMLDivElement>(effectiveStrength);

  return (
    <div
      ref={ref}
      className={`overflow-hidden ${src ? 'bg-white' : ''} ${className}`}
    >
      <div
        className="w-full h-full"
        style={{
          transform: offset === 0 ? undefined : `translate3d(0, ${offset.toFixed(2)}px, 0)`,
          willChange: offset === 0 ? undefined : 'transform'
        }}
      >
        {src ? (
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain p-2 sm:p-3 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
          />
        ) : (
          children
        )}
      </div>
    </div>
  );
};
