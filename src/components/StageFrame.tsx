import React from 'react';
import { EASE_OUT_EXPO, useParallax } from '../motion';

/**
 * Phase 3 of docs/buzz-alignment-plan.md — stage the work instead of
 * flattening it.
 *
 * Buzz presents work as physical objects in rooms: a screen on a floor, a
 * laptop on a sofa. We get most of that read without photographic compositing
 * by building the device in CSS and giving it a lit ground, a contact shadow
 * and a slow parallax drift against its backdrop. It costs no new dependency
 * and works for any capture, at any aspect ratio.
 *
 * Photographic room compositing is the obvious v2 and would slot in behind
 * the same API.
 */

interface StageFrameProps {
  children: React.ReactNode;
  /** Shown in the browser chrome's address pill. Omit for a bare screen. */
  label?: string;
  /** Pixels of drift across a viewport of scroll. 0 disables. */
  parallax?: number;
  /** Aspect of the whole stage, not the screen inside it. */
  className?: string;
  /** Lifts the device slightly on hover of an ancestor marked `group`. */
  hoverLift?: boolean;
}

/** A capture presented as a browser window standing on a lit ground. */
export const StageFrame: React.FC<StageFrameProps> = ({
  children,
  label,
  parallax = 26,
  className = 'aspect-[16/10]',
  hoverLift = true
}) => {
  const { ref, offset } = useParallax<HTMLDivElement>(parallax);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden bg-[var(--ink)] ${className}`}
      style={{ perspective: '1400px' }}
    >
      {/* Ground: a pool of light the device stands in */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 80% at 50% 8%, #FFFFFF 0%, #F0EEEA 45%, #E2DFD9 100%)'
        }}
      />
      {/* Horizon line, so the device reads as standing rather than pasted */}
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 bottom-[14%] h-px bg-white/[0.07]"
      />

      {/* The device, drifting against the ground */}
      <div
        className={`absolute inset-x-[7%] top-[9%] bottom-[16%] ${
          hoverLift ? 'transition-transform duration-[900ms] group-hover:-translate-y-1.5' : ''
        }`}
        style={{
          transform: `translate3d(0, ${offset * -0.35}px, 0)`,
          transitionTimingFunction: EASE_OUT_EXPO
        }}
      >
        <div className="relative w-full h-full flex flex-col bg-[var(--paper)] border border-[var(--line-strong)] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)] overflow-hidden">
          {label !== undefined && (
            <div className="flex items-center gap-2 px-2.5 py-1.5 bg-[var(--bone)] border-b border-[var(--line)] shrink-0">
              <span className="flex gap-1 shrink-0" aria-hidden="true">
                <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
              </span>
              <span className="flex-1 min-w-0 px-2 py-0.5 bg-[var(--bone)] text-[8px] sm:text-[9px] font-mono text-[var(--muted)] truncate rounded-sm">
                {label}
              </span>
            </div>
          )}
          <div className="relative flex-1 min-h-0 overflow-hidden">{children}</div>
        </div>

        {/* Contact shadow under the device */}
        <div
          aria-hidden="true"
          className="absolute left-[8%] right-[8%] -bottom-4 h-6 rounded-[50%] bg-black/55 blur-xl"
        />
      </div>
    </div>
  );
};

interface StageFloatProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  parallax?: number;
  className?: string;
}

/**
 * A capture floating on a lit ground, for images that are already their own
 * artefact (ad previews, report tables) and gain nothing from browser chrome.
 */
export const StageFloat: React.FC<StageFloatProps> = ({
  src,
  alt,
  width,
  height,
  parallax = 18,
  // The caller owns positioning. Hardcoding `relative` here collapsed the
  // root to zero height when a caller passed `absolute inset-0`.
  className = 'relative'
}) => {
  const { ref, offset } = useParallax<HTMLDivElement>(parallax);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(100% 70% at 50% 0%, #F3F6F8 0%, #DFE6EB 55%, #C8D3DA 100%)'
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-4">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="max-h-full max-w-full object-contain shadow-[0_22px_45px_-18px_rgba(2,31,38,0.65)] transition-transform duration-[900ms] group-hover:scale-[1.05]"
          style={{
            transform: `translate3d(0, ${offset * -0.3}px, 0)`,
            transitionTimingFunction: EASE_OUT_EXPO
          }}
        />
      </div>
    </div>
  );
};
