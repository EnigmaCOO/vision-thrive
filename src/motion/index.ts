/**
 * Vision Thrive - Motion foundation
 *
 * One place for easing tokens, the reduced-motion gate and the scroll-driven
 * hooks every section shares. Phase 0 of docs/buzz-alignment-plan.md.
 *
 * Rules:
 * - Every effect in the app reads its reduced-motion answer from here.
 * - Media queries are *live*. Nothing may branch on a one-shot
 *   `window.innerWidth` read at mount: that leaves the desktop layout running
 *   at phone width after a resize or a rotation.
 * - No new dependencies. This app is deployed through Google AI Studio, which
 *   installs from package.json, so the motion layer stays dependency-free.
 */

import { useEffect, useRef, useState } from 'react';

/** The ease used across the site. Matches the inline curve already in use. */
export const EASE_OUT_EXPO = 'cubic-bezier(0.16, 1, 0.3, 1)';
export const EASE_OUT_SOFT = 'cubic-bezier(0.22, 1, 0.36, 1)';

export const DURATION = {
  quick: 300,
  base: 500,
  slow: 700,
  reveal: 900
} as const;

/** One-shot read, for imperative code that cannot use a hook. */
export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Live media query. Re-renders when the match changes. */
export const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    // Safari < 14 only has the deprecated listener API.
    if (mql.addEventListener) {
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    }
    mql.addListener(onChange);
    return () => mql.removeListener(onChange);
  }, [query]);

  return matches;
};

/** Live reduced-motion preference. */
export const useReducedMotion = (): boolean =>
  useMediaQuery('(prefers-reduced-motion: reduce)');

/** True below Tailwind's md breakpoint, updated on resize and rotation. */
export const useIsCompact = (): boolean => useMediaQuery('(max-width: 767px)');

/** True for mouse/trackpad pointers. Used to keep pointer toys off touch. */
export const useHasFinePointer = (): boolean =>
  useMediaQuery('(hover: hover) and (pointer: fine)');

/**
 * Reveals an element once it scrolls into view.
 * Returns immediately in the revealed state under reduced motion.
 */
export const useReveal = <T extends HTMLElement>(options?: {
  threshold?: number;
  rootMargin?: string;
}) => {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (reduced) {
      setShown(true);
      return;
    }
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      {
        // Buzz's trigger point: `top 85%`, i.e. fire when the element's top
        // crosses 85% of the viewport. Expressed as a root shrunk 15% from
        // the bottom.
        threshold: options?.threshold ?? 0,
        rootMargin: options?.rootMargin ?? '0px 0px -15% 0px'
      }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [reduced, options?.threshold, options?.rootMargin]);

  return { ref, shown };
};

/**
 * Scroll-linked parallax offset in pixels.
 *
 * `strength` is how far the element drifts against the scroll across one
 * viewport of travel. Positive drifts up as the page scrolls down. Returns 0
 * under reduced motion, so callers need no branch of their own.
 */
export const useParallax = <T extends HTMLElement>(strength = 40) => {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (reduced) {
      setOffset(0);
      return;
    }
    const node = ref.current;
    if (!node) return;

    let frame = 0;
    let visible = true;

    const measure = () => {
      frame = 0;
      if (!visible) return;
      const rect = node.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      // -1 when the element sits a viewport below, +1 when a viewport above.
      const progress = (viewport / 2 - (rect.top + rect.height / 2)) / viewport;
      setOffset(Math.max(-1.5, Math.min(1.5, progress)) * strength);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    };

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(([e]) => {
            visible = e.isIntersecting;
            if (visible) onScroll();
          })
        : null;
    io?.observe(node);

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      io?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reduced, strength]);

  return { ref, offset };
};

/**
 * Locks page scrolling while a full-screen overlay is open, and tells
 * SmoothScroll to stand down via a data flag. Compensates for the scrollbar
 * so the layout behind the overlay does not jump.
 *
 * Nested locks are reference counted: closing one overlay while another is
 * still open must not release the page.
 */
let lockCount = 0;

export const useBodyScrollLock = (locked: boolean): void => {
  useEffect(() => {
    if (!locked || typeof document === 'undefined') return;

    const body = document.body;
    if (lockCount === 0) {
      const gap = window.innerWidth - document.documentElement.clientWidth;
      body.dataset.scrollLocked = 'true';
      body.style.overflow = 'hidden';
      if (gap > 0) body.style.paddingRight = `${gap}px`;
    }
    lockCount += 1;

    return () => {
      lockCount = Math.max(0, lockCount - 1);
      if (lockCount === 0) {
        delete body.dataset.scrollLocked;
        body.style.overflow = '';
        body.style.paddingRight = '';
      }
    };
  }, [locked]);
};

/**
 * Progress (0..1) of a tall "track" element scrolling past a sticky child.
 *
 * 0 is the moment the track's top reaches the top of the viewport; 1 is when
 * its bottom does. Pair with a `sticky top-0 h-screen` child to scrub an
 * animation across the track's extra height. Returns 0 under reduced motion,
 * so callers can render the resting state without a branch of their own.
 */
export const useScrollProgress = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduced) {
      setProgress(0);
      return;
    }
    const node = ref.current;
    if (!node) return;

    let frame = 0;
    let visible = true;

    const measure = () => {
      frame = 0;
      if (!visible) return;
      const rect = node.getBoundingClientRect();
      const travel = node.offsetHeight - window.innerHeight;
      if (travel <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.max(0, Math.min(1, -rect.top / travel)));
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    };

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(([e]) => {
            visible = e.isIntersecting;
            if (visible) onScroll();
          })
        : null;
    io?.observe(node);

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      io?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reduced]);

  return { ref, progress };
};

/**
 * Like useScrollProgress, but hands progress to a callback instead of React
 * state, so a scrubbed animation can write styles straight to the DOM.
 *
 * Driving a scrub through setState re-renders the whole subtree on every
 * scroll frame — for a section containing a playing <video> that is real work
 * sixty times a second, for an effect that only touches inline styles.
 */
export const useScrollScrub = <T extends HTMLElement>(
  onProgress: (progress: number) => void,
  active = true
) => {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();
  const cb = useRef(onProgress);
  cb.current = onProgress;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (reduced || !active) {
      cb.current(1);
      return;
    }

    let frame = 0;
    let visible = true;

    const measure = () => {
      frame = 0;
      if (!visible) return;
      const rect = node.getBoundingClientRect();
      const travel = node.offsetHeight - window.innerHeight;
      cb.current(travel <= 0 ? 0 : Math.max(0, Math.min(1, -rect.top / travel)));
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    };

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(([e]) => {
            visible = e.isIntersecting;
            if (visible) onScroll();
          })
        : null;
    io?.observe(node);

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      io?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reduced, active]);

  return ref;
};
