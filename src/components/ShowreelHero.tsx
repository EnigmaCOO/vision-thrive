import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Maximize2, Volume2, VolumeX } from 'lucide-react';
import { useIsCompact, useReducedMotion, useScrollScrub } from '../motion';

/**
 * The landing hero: the showreel unfolding out of the page, with the copy
 * over it.
 *
 * The unfold is Buzz Interactive's, measured rather than guessed. Their
 * `.video-wrapper` sits inside a `.sticky-track` and a ScrollTrigger scrubs a
 * clip-path from a skewed quadrilateral out to a full rectangle:
 *
 *   polygon(16.69% 0.83%, 89.99% 33.37%, 99.17% 99.17%, 0% 78.31%)
 *
 * Read off their live page: trigger `top 60%`, end `bottom bottom`,
 * `scrub: true`, on a `.sticky-track` of two viewports holding a sticky
 * 100vh wrap. Measured through that scroll, their panel grows from 688x625
 * to 859x780 — a scale of 0.8 to 1 — while the clip resolves, and it is
 * square by roughly half the track. The reel therefore appears to unfold out
 * of the page rather than simply fade in. Those are the numbers used here.
 *
 * Moving the reel into the hero does not cost the effect — it costs the
 * trigger point. There is no scroll above a hero, so the track carries its
 * own travel (170vh with a sticky stage) and the unfold is scrubbed across
 * the first part of it. The reel is full bleed by the time the track
 * releases.
 *
 * Playback rules carried over from the old band:
 *  - Audible autoplay is refused until the visitor has interacted with the
 *    page, so an audible play() that throws falls back to muted and the
 *    control reports the real state.
 *  - Playback is gated on a direct measurement of how much of the hero is on
 *    screen, so the soundtrack cannot carry on over the rest of the page.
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

/** Ease-out so the shape resolves early and the full-bleed state has room. */
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

const polygonAt = (t: number) =>
  `polygon(${SKEWED.map(
    ([x, y], i) =>
      `${lerp(x, SQUARE[i][0], t).toFixed(2)}% ${lerp(y, SQUARE[i][1], t).toFixed(2)}%`
  ).join(', ')})`;

/** The unfold finishes well before the track releases. */
const UNFOLD_SPAN = 0.55;

export const ShowreelHero: React.FC<{ onOpenQuote: () => void }> = ({ onOpenQuote }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const compact = useIsCompact();

  // The unfold is desktop-only: on a phone it costs a lot of compositing for
  // an effect that barely reads at that width.
  const scrub = !reduced && !compact;

  const [muted, setMuted] = useState(false);

  // Written imperatively rather than through state: this runs on every scroll
  // frame and must not re-render the video element.
  const trackRef = useScrollScrub<HTMLElement>((progress) => {
    const panel = panelRef.current;
    if (!panel) return;
    const t = ease(Math.min(progress / UNFOLD_SPAN, 1));
    panel.style.clipPath = polygonAt(t);
    panel.style.transform = `scale(${lerp(0.8, 1, t).toFixed(4)})`;

    // The copy settles as the panel resolves.
    const copy = copyRef.current;
    if (copy) {
      copy.style.opacity = String(Math.min(0.72 + t * 0.28, 1));
      copy.style.transform = `translateY(${lerp(18, 0, t).toFixed(2)}px)`;
    }
  }, scrub);

  // One node, two refs.
  const setSection = useCallback(
    (node: HTMLElement | null) => {
      (sectionRef as React.MutableRefObject<HTMLElement | null>).current = node;
      (trackRef as React.MutableRefObject<HTMLElement | null>).current = node;
    },
    [trackRef]
  );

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
    v.muted = false;
    setMuted(false);
    const el = v as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (el.webkitEnterFullscreen) {
      el.webkitEnterFullscreen();
    }
    v.play().catch(() => {});
  }, []);

  return (
    <section
      ref={setSection}
      aria-label="Vision Thrive showreel"
      className={`relative bg-[var(--paper)] ${scrub ? 'h-[170vh]' : ''}`}
    >
      <div
        className={`overflow-hidden on-ink bg-[var(--ink)] ${
          scrub
            ? 'sticky top-0 h-screen'
            : 'relative min-h-[88vh] sm:min-h-[92vh] flex items-end'
        }`}
      >
        {/* The unfolding panel. */}
        <div
          ref={panelRef}
          className="absolute inset-0 will-change-[clip-path,transform]"
          style={
            scrub
              ? { clipPath: polygonAt(0), transform: 'scale(0.8)' }
              : undefined
          }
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
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,12,12,0.94)_0%,rgba(10,12,12,0.74)_44%,rgba(10,12,12,0.28)_100%)]"
          />
        </div>

        <div className="absolute top-24 right-5 sm:right-7 flex items-center gap-2 z-20">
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

        <div
          className={`relative z-10 w-full max-w-7xl mx-auto px-6 ${
            scrub
              ? 'h-full flex flex-col justify-end pb-16 sm:pb-24 pt-32'
              : 'pb-16 sm:pb-24 pt-32'
          }`}
        >
          <div ref={copyRef} className="max-w-4xl" style={scrub ? { opacity: 0.72 } : undefined}>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-[var(--gold)]">
              <span>Design. Build. Grow.</span>
              <span aria-hidden="true" className="opacity-40">
                /
              </span>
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
      </div>
    </section>
  );
};
