import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Maximize2, Volume2, VolumeX, X } from 'lucide-react';
import {
  useBodyScrollLock,
  useIsCompact,
  useReducedMotion,
  useScrollScrub
} from '../motion';

/**
 * The showreel band.
 *
 * The unfold is lifted from Buzz Interactive, measured rather than guessed:
 * their `.video-wrapper` sits inside a `sticky-track` and animates a
 * clip-path polygon from a skewed quadrilateral —
 *   polygon(16.69% 0.83%, 89.99% 33.37%, 99.17% 99.17%, 0% 78.31%)
 * — out to a full rectangle as the track scrolls. The panel grows into
 * full-bleed at the same time, so the reel appears to unfold out of the page.
 *
 * Weight discipline: the reel is not cut. It streams in full from a 3.6 MB
 * faststart encode, begins fetching only once the band is near the viewport,
 * and pauses when it scrolls away. Expanding reuses the same file.
 */

const REEL_SRC = '/media/hero/hero-stream.mp4';
const POSTER_SRC = '/media/hero/hero-poster.jpg';

/** Measured from buzzinteractive.co. Corners in percent, clockwise from top-left. */
const SKEWED: [number, number][] = [
  [16.69, 0.83],
  [89.99, 33.37],
  [99.17, 99.17],
  [0, 78.31]
];
const SQUARE: [number, number][] = [
  [0, 0],
  [100, 0],
  [100, 100],
  [0, 100]
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Ease-out so the shape resolves early and the full-bleed state has room to breathe. */
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

const polygonAt = (t: number) =>
  `polygon(${SKEWED.map(
    ([x, y], i) =>
      `${lerp(x, SQUARE[i][0], t).toFixed(2)}% ${lerp(y, SQUARE[i][1], t).toFixed(2)}%`
  ).join(', ')})`;

export const CinematicBand: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [expanded, setExpanded] = useState(false);
  // Sound on by default. Browsers block audible autoplay until the visitor has
  // interacted with the page, so this flips itself to muted if play() is
  // rejected, and the control then invites a click to turn it back on.
  const [muted, setMuted] = useState(false);
  const reduced = useReducedMotion();
  const compact = useIsCompact();

  // The sticky unfold is desktop-only: on a phone it costs a lot of compositing
  // for an effect nobody can see much of, so the band renders at rest instead.
  const scrub = !reduced && !compact;

  // Styles are written straight to the nodes. Routing this through state would
  // re-render the band — video included — on every scroll frame.
  const paint = useCallback((raw: number) => {
    const panel = panelRef.current;
    if (!panel) return;
    const t = ease(raw);

    panel.style.width = `${lerp(74, 100, t)}%`;
    panel.style.height = `${lerp(66, 100, t)}%`;
    panel.style.clipPath = polygonAt(t);
    panel.style.borderRadius = `${lerp(20, 0, t)}px`;
    panel.style.boxShadow =
      t >= 0.999
        ? 'none'
        : `0 ${lerp(50, 0, t)}px ${lerp(90, 0, t)}px -30px rgba(10,12,12,${lerp(0.55, 0, t)})`;

    const copy = copyRef.current;
    if (copy) {
      const copyIn = Math.max(0, Math.min(1, (t - 0.55) / 0.35));
      copy.style.opacity = String(copyIn);
      copy.style.transform = `translateY(${lerp(22, 0, copyIn)}px)`;
    }
  }, []);

  const trackRef = useScrollScrub<HTMLElement>(paint, scrub);

  useBodyScrollLock(expanded);

  useEffect(() => {
    const node = stageRef.current;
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

  // Playback is driven by a direct measurement on scroll rather than by
  // IntersectionObserver thresholds. The band is taller than the viewport and
  // its panel is sticky, so threshold crossings fired inconsistently and left
  // the soundtrack playing over the rest of the page. Measuring how much of
  // the band is actually on screen is unambiguous.
  useEffect(() => {
    const v = videoRef.current;
    const section = trackRef.current;
    if (!v || !section) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const r = section.getBoundingClientRect();
      const visible = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
      const showing = visible > window.innerHeight * 0.35;

      if (expanded || reduced || !showing) {
        if (!v.paused) v.pause();
        return;
      }
      if (v.paused) {
        v.muted = muted;
        v.play().catch(() => {
          // Audible autoplay refused: fall back to muted so the reel still runs.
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
  }, [inView, reduced, muted, expanded, trackRef]);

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

  const closeExpanded = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    setExpanded(false);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeExpanded();
    };
    // Leaving full screen by any route (Esc, the browser's own control)
    // should close the viewer rather than leave it stranded as an overlay.
    const onFsChange = () => {
      if (!document.fullscreenElement) setExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, [expanded, closeExpanded]);

  return (
    <section
      ref={trackRef}
      id="showreel"
      className={`relative bg-[var(--paper)] ${scrub ? 'h-[140vh]' : ''}`}
      aria-label="Vision Thrive showreel"
    >
      <div
        className={`${
          scrub ? 'sticky top-0 h-screen' : 'h-[62vh] min-h-[420px]'
        } w-full overflow-hidden flex items-center justify-center`}
      >
        <div
          ref={(node) => {
            stageRef.current = node;
            panelRef.current = node;
          }}
          className="on-ink relative overflow-hidden bg-[var(--paper)]"
          style={
            scrub
              ? {
                  width: '74%',
                  height: '66%',
                  clipPath: polygonAt(0),
                  borderRadius: '20px',
                  willChange: 'clip-path, width, height'
                }
              : { width: '100%', height: '100%', clipPath: polygonAt(1) }
          }
        >
          {inView ? (
            <video
              ref={videoRef}
              className="absolute inset-0 w-full h-full object-cover"
              src={REEL_SRC}
              poster={POSTER_SRC}
              muted={muted}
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

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[var(--paper)] via-[var(--paper)]/55 via-45% to-transparent"
          />

          <div
            ref={copyRef}
            className="absolute inset-x-0 bottom-0 px-6 sm:px-10 pb-8 sm:pb-12"
            style={scrub ? { opacity: 0, transform: 'translateY(22px)' } : undefined}
          >
            <div className="max-w-3xl space-y-4 mx-auto sm:mx-0 sm:ml-[max(0px,calc((100vw-80rem)/2))]">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--gold-deep)]">
                The showreel
              </div>
              <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-black tracking-[-0.02em] leading-[0.98] text-[var(--ink)] uppercase">
                Design. Build. Grow.
              </h2>
              <p className="text-sm sm:text-base text-[var(--body)] leading-relaxed max-w-xl">
                Ninety-three seconds of what the studio ships — identity, interface, motion and
                the built things behind them.
              </p>
              <button
                type="button"
                onClick={toggleMute}
                aria-pressed={muted}
                aria-label={muted ? 'Unmute the showreel' : 'Mute the showreel'}
                className="mr-3 inline-flex items-center gap-2 px-4 py-3.5 border border-[var(--line-strong)] text-[var(--ink)] hover:border-[var(--gold)] text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer align-middle"
              >
                {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[var(--gold-deep)]" />}
                <span>{muted ? 'Sound off' : 'Sound on'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMuted(false);
                  setExpanded(true);
                  // This click is the gesture the Fullscreen API requires.
                  // If it is unavailable or refused, the overlay still covers
                  // the viewport, so the control keeps its promise either way.
                  window.requestAnimationFrame(() => {
                    const el = dialogRef.current;
                    el?.requestFullscreen?.().catch(() => {});
                  });
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[var(--gold)] text-[var(--on-gold)] hover:bg-[var(--gold-hover)] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--paper)]"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Watch full screen</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {expanded && (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-[70] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-[fadeIn_0.2s_ease-out]"
          role="dialog"
          aria-modal="true"
          aria-label="Full showreel"
          onClick={() => closeExpanded()}
        >
          <button
            type="button"
            onClick={() => closeExpanded()}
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
            muted={muted}
            ref={(el) => {
              if (el && videoRef.current) {
                el.currentTime = videoRef.current.currentTime;
                el.muted = muted;
              }
            }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};
