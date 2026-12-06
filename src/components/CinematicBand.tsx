import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Play, X } from 'lucide-react';
import { useBodyScrollLock, useReducedMotion } from '../motion';

/**
 * The full-bleed showreel band — Phase 2 of docs/buzz-alignment-plan.md, which
 * was blocked on an asset until the studio produced one.
 *
 * Buzz cuts from a white hero straight into black kinetic type. This does the
 * same with the studio's own reel. The band is `.on-ink`, so every token flips
 * and the surrounding utilities render light-on-dark without special cases.
 *
 * Weight discipline: the reel is not cut. It streams in full from a 3.6 MB
 * faststart encode, begins fetching only once the band is near the viewport,
 * and pauses when it scrolls away. Expanding reuses the same file, so nothing
 * is downloaded twice.
 */

/** The full 93-second reel, re-encoded for streaming: 1280x720, 30fps,
 *  H.264 at ~300 kb/s, 3.6 MB, with the moov atom moved to the front so
 *  playback starts on the first chunk instead of waiting for the file. */
const REEL_SRC = '/media/hero/hero-stream.mp4';
const POSTER_SRC = '/media/hero/hero-poster.jpg';

export const CinematicBand: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();

  useBodyScrollLock(expanded);

  // Only fetch the loop once the band is close to screen.
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: '300px 0px' }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  // Pause the loop when it scrolls away; no point decoding off-screen.
  useEffect(() => {
    const node = sectionRef.current;
    const v = videoRef.current;
    if (!node || !v || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !reduced) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.15 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [inView, reduced]);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded]);

  return (
    <section
      ref={sectionRef}
      id="showreel"
      className="on-ink relative w-full overflow-hidden bg-[var(--paper)]"
      aria-label="Vision Thrive showreel"
    >
      <div className="relative h-[62vh] min-h-[420px] sm:h-[78vh]">
        {inView ? (
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            src={REEL_SRC}
            poster={POSTER_SRC}
            muted
            loop
            playsInline
            preload="none"
            autoPlay={!reduced}
            aria-hidden="true"
          />
        ) : (
          <img
            src={POSTER_SRC}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Legibility scrim — the reel is dark already, this just steadies it */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--paper)] via-[var(--paper)]/55 via-45% to-transparent"
        />

        <div className="relative h-full max-w-7xl mx-auto px-6 flex flex-col justify-end pb-10 sm:pb-14">
          <div className="max-w-3xl space-y-5">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--gold-deep)]">
              The showreel
            </div>
            <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-black tracking-[-0.02em] leading-[0.98] text-[var(--ink)] uppercase">
              Design. Build. Grow.
            </h2>
            <p className="text-sm sm:text-base text-[var(--body)] leading-relaxed max-w-xl">
              Ninety-three seconds of what the studio ships — identity, interface, motion and the
              built things behind them.
            </p>

            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[var(--gold)] text-[var(--on-gold)] hover:bg-[var(--gold-hover)] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--paper)]"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Watch with sound</span>
            </button>
          </div>
        </div>
      </div>

      {expanded && (
        <div
          className="fixed inset-0 z-[70] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-[fadeIn_0.2s_ease-out]"
          role="dialog"
          aria-modal="true"
          aria-label="Full showreel"
          onClick={() => setExpanded(false)}
        >
          <button
            type="button"
            onClick={() => setExpanded(false)}
            aria-label="Close showreel"
            className="absolute top-5 right-5 p-2.5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <video
            className="max-w-full max-h-full w-auto shadow-2xl"
            src={REEL_SRC}
            poster={POSTER_SRC}
            controls
            autoPlay
            playsInline
            ref={(el) => {
              // Pick up where the muted band had reached.
              if (el && videoRef.current) el.currentTime = videoRef.current.currentTime;
            }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Affordance hint, desktop only */}
      <div className="pointer-events-none absolute top-6 right-6 hidden sm:flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[var(--muted)]">
        <Maximize2 className="w-3 h-3" />
        <span>Muted · 93s reel</span>
      </div>
    </section>
  );
};
