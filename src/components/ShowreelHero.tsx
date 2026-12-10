import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Maximize2, Volume2, VolumeX } from 'lucide-react';
import { useReducedMotion } from '../motion';

/**
 * The landing hero: the showreel itself, full bleed, with the copy over it.
 *
 * Phase B of docs/landing-redesign-plan.md. The reel used to sit in its own
 * band one screen below the fold, unfolding out of a clip-path as the page
 * scrolled past it. That effect cannot survive the move — a hero is the first
 * thing on screen, so there is no scroll before it to drive an unfold. What
 * carries over from CinematicBand is the part that matters: the playback
 * rules.
 *
 *  - Audible autoplay is refused by every browser until the visitor has
 *    interacted with the page, so an audible play() that throws falls back to
 *    muted and the reel still runs. The control then reads the real state.
 *  - Playback is gated on a direct measurement of how much of the hero is on
 *    screen, not on IntersectionObserver thresholds, so the soundtrack cannot
 *    carry on playing over the rest of the page.
 *  - The reel is the largest asset on the site and now sits in front of the
 *    LCP, so the poster is a real first paint and `preload="metadata"` keeps
 *    the opening cheap without blocking it.
 */

const REEL_SRC = '/media/hero/hero-stream.mp4';
const POSTER_SRC = '/media/hero/hero-poster.jpg';

export const ShowreelHero: React.FC<{ onOpenQuote: () => void }> = ({ onOpenQuote }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  // Starts audible by request. Flips itself if the browser refuses, so the
  // button always reports what is actually happening.
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    const section = sectionRef.current;
    if (!v || !section) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const r = section.getBoundingClientRect();
      const visible = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
      const showing = visible > window.innerHeight * 0.35;

      if (reduced || !showing) {
        if (!v.paused) v.pause();
        return;
      }
      if (v.paused) {
        v.muted = muted;
        v.play().catch(() => {
          if (!v.muted) {
            v.muted = true;
            setMuted(true);
            v.play().catch(() => {});
          }
        });
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reduced, muted]);

  const toggleMute = useCallback(() => {
    const v = videoRef.current;
    setMuted((prev) => {
      const next = !prev;
      if (v) {
        v.muted = next;
        // Unmuting is a user gesture, so this play() is always allowed.
        if (!next) v.play().catch(() => {});
      }
      return next;
    });
  }, []);

  const goFullscreen = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    // Unmute on the way in: going full screen is a deliberate "show me this".
    v.muted = false;
    setMuted(false);
    const el = v as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (el.webkitEnterFullscreen) {
      // iOS Safari only exposes the video element's own full-screen.
      el.webkitEnterFullscreen();
    }
    v.play().catch(() => {});
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Vision Thrive showreel"
      className="relative min-h-[88vh] sm:min-h-[92vh] flex items-end overflow-hidden bg-[var(--ink)] on-ink"
    >
      <video
        ref={videoRef}
        src={REEL_SRC}
        poster={POSTER_SRC}
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Scrim. Heavier on the left so the copy holds contrast whatever the
          frame underneath is doing. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,12,12,0.94)_0%,rgba(10,12,12,0.74)_44%,rgba(10,12,12,0.28)_100%)]"
      />

      <div className="absolute top-24 right-5 sm:right-7 flex items-center gap-2 z-10">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute the showreel' : 'Mute the showreel'}
          className="inline-flex items-center gap-2 bg-black/55 hover:bg-black/75 border border-white/30 text-white px-3.5 py-2.5 text-[11px] font-mono uppercase tracking-wider transition-colors backdrop-blur-sm"
        >
          {muted ? (
            <VolumeX className="w-3.5 h-3.5" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-[var(--gold)]" />
          )}
          <span className="hidden sm:inline">{muted ? 'Sound off' : 'Sound on'}</span>
        </button>
        <button
          type="button"
          onClick={goFullscreen}
          aria-label="Watch the showreel full screen"
          className="inline-flex items-center gap-2 bg-black/55 hover:bg-black/75 border border-white/30 text-white px-3.5 py-2.5 text-[11px] font-mono uppercase tracking-wider transition-colors backdrop-blur-sm"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Full screen</span>
        </button>
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-6 pb-16 sm:pb-24 pt-32">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-[var(--gold)]">
            <span>Design. Build. Grow.</span>
            <span aria-hidden="true" className="opacity-40">/</span>
            <span className="text-white/70">USA · UAE · Pakistan</span>
          </div>

          <h1 className="mt-5 text-[2.6rem] leading-[0.98] sm:text-6xl lg:text-7xl font-black tracking-[-0.03em] text-white">
            Work you can hold.
            <br />
            Work you can measure.
          </h1>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-white/80 max-w-lg">
            A full-service creative and technology studio. Eleven disciplines, three
            continents, and evidence for every claim on this site.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[var(--gold)] hover:bg-[var(--gold-hover)] text-[var(--on-gold)] text-xs font-mono font-bold uppercase tracking-wider transition-colors"
            >
              <span>Start a project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-white/35 hover:border-[var(--gold)] text-white text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-[var(--gold)]" />
              <span>See all services</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
