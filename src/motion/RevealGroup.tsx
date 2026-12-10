import React from 'react';
import { useReveal } from './index';

/**
 * Staggers a grid's children in as it enters, without restructuring the grid.
 *
 * Uses `.vt-enter`, not the existing `.vt-stagger`: that one is already
 * defined in index.css and expects children to carry `.vt-rise` and the
 * container to carry `.has-entered`. These grids' children carry neither, so
 * reusing the name would have meant either editing every card or quietly
 * redefining a convention other sections rely on.
 *
 * Wrapping every card in its own <Reveal> means editing the inside of each
 * section; this swaps the grid container itself and lets CSS do the stagger,
 * which keeps complex sections (the catalogue filter, the tender selector)
 * untouched. Same trigger point as <Reveal>: Buzz's `top 85%`.
 */
export const RevealGroup: React.FC<{
  children: React.ReactNode;
  className?: string;
  id?: string;
}> = ({ children, className = '', id }) => {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} id={id} className={`vt-enter ${shown ? 'is-live' : ''} ${className}`}>
      {children}
    </div>
  );
};
