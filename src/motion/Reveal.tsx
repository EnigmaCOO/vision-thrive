import React from 'react';
import { EASE_OUT_EXPO, useReveal } from './index';

/**
 * The standard entrance, applied to headings, paragraphs and cards.
 *
 * Buzz fires 17 of their 20 ScrollTriggers at `start: "top 85%"` with no
 * scrub — a one-shot reveal as the element's top crosses 85% of the viewport.
 * That single trigger point, used consistently, is most of why their page
 * reads as staged rather than as a document that happens to fade in.
 */
export const Reveal: React.FC<{
  children: React.ReactNode;
  /** Stagger within a group, in milliseconds. */
  delay?: number;
  /** Travel distance in pixels. */
  distance?: number;
  className?: string;
  as?: 'div' | 'li' | 'section';
}> = ({ children, delay = 0, distance = 26, className = '', as = 'div' }) => {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const Tag = as;

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'translateY(0)' : `translateY(${distance}px)`,
        transition: `opacity 760ms ${EASE_OUT_EXPO} ${delay}ms, transform 760ms ${EASE_OUT_EXPO} ${delay}ms`
      }}
    >
      {children}
    </Tag>
  );
};
