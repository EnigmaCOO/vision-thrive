import { useEffect } from 'react';
import { useHasFinePointer, useReducedMotion } from './index';

/**
 * Dependency-free inertia scrolling.
 *
 * Why not a library: this app ships through Google AI Studio, which installs
 * from package.json, so every added package is deployment risk. Why not a
 * transform-translated wrapper (the usual approach): it breaks `position:
 * sticky`, which the archive's metric column and the hero stage both rely on,
 * and it desynchronises GSAP ScrollTrigger. This damps the *real* scroll
 * position instead, so sticky, ScrollTrigger, IntersectionObserver, anchor
 * links and the scrollbar all keep working.
 *
 * It stays out of the way: off for touch and coarse pointers, off under
 * reduced motion, and it never swallows a wheel event aimed at something that
 * can scroll itself (modals, the transcribed report table, long viewers).
 */

const LERP = 0.1;
const SETTLE_PX = 0.4;

/** Does this element scroll in the wheel's direction, with room left to move? */
const canScroll = (el: Element, deltaY: number): boolean => {
  const style = window.getComputedStyle(el);
  const overflowY = style.overflowY;
  if (overflowY !== 'auto' && overflowY !== 'scroll' && overflowY !== 'overlay') return false;
  const { scrollTop, scrollHeight, clientHeight } = el as HTMLElement;
  if (scrollHeight <= clientHeight + 1) return false;
  if (deltaY < 0) return scrollTop > 0;
  return Math.ceil(scrollTop + clientHeight) < scrollHeight;
};

/** Walk up from the wheel target looking for something that handles it itself. */
const hasScrollableAncestor = (start: EventTarget | null, deltaY: number): boolean => {
  let node = start instanceof Element ? start : null;
  while (node && node !== document.body && node !== document.documentElement) {
    if (canScroll(node, deltaY)) return true;
    node = node.parentElement;
  }
  return false;
};

export const SmoothScroll = (): null => {
  const reduced = useReducedMotion();
  const finePointer = useHasFinePointer();
  const enabled = finePointer && !reduced;

  useEffect(() => {
    if (!enabled) return;
    if (typeof window === 'undefined') return;

    const root = document.documentElement;
    const prevScrollBehavior = root.style.scrollBehavior;

    let target = window.scrollY;
    let current = window.scrollY;
    let frame = 0;
    let animating = false;
    // Set while we drive window.scrollTo, so our own scroll events are ignored.
    let selfScrolling = false;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const stop = () => {
      animating = false;
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      root.style.scrollBehavior = prevScrollBehavior;
    };

    const tick = () => {
      frame = 0;
      const distance = target - current;

      if (Math.abs(distance) < SETTLE_PX) {
        current = target;
        selfScrolling = true;
        window.scrollTo({ top: Math.round(current), behavior: 'auto' });
        selfScrolling = false;
        animating = false;
        root.style.scrollBehavior = prevScrollBehavior;
        return;
      }

      current += distance * LERP;
      selfScrolling = true;
      window.scrollTo({ top: Math.round(current), behavior: 'auto' });
      selfScrolling = false;
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (animating) return;
      animating = true;
      root.style.scrollBehavior = 'auto';
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      // Pinch-zoom and modifier gestures belong to the browser.
      if (e.ctrlKey || e.metaKey || e.defaultPrevented) return;
      // An overlay owns the page right now.
      if (document.body.dataset.scrollLocked === 'true') return;
      // Horizontal intent: leave it alone.
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      // Something nested wants this wheel (modal body, scrollable table).
      if (hasScrollableAncestor(e.target, e.deltaY)) return;

      // DOM_DELTA_LINE / DOM_DELTA_PAGE arrive from mice and some drivers.
      const scale = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;

      e.preventDefault();
      if (!animating) current = window.scrollY;
      target = Math.max(0, Math.min(maxScroll(), target + e.deltaY * scale));
      start();
    };

    /** Keyboard, anchor jumps, scrollbar drags and programmatic scrolls. */
    const onScroll = () => {
      if (selfScrolling) return;
      stop();
      current = window.scrollY;
      target = window.scrollY;
    };

    const onResize = () => {
      target = Math.max(0, Math.min(maxScroll(), target));
    };

    // Touch and pen keep the platform's own physics.
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') onScroll();
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    return () => {
      stop();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [enabled]);

  return null;
};
