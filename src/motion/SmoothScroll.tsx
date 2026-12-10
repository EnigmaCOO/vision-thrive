import { useEffect } from 'react';
import Lenis from 'lenis';
import { useReducedMotion } from './index';

/**
 * Lenis, mounted once.
 *
 * This is the layer that most separates the feel of buzzinteractive.co from a
 * default page: their `<html>` carries the `lenis` class and every scroll-
 * driven effect on the site rides on it. Scrolling eases to a stop instead of
 * halting, which makes scrubbed effects read as motion rather than as steps.
 *
 * An earlier hand-rolled version of this was removed because it damped the
 * trackpad's own momentum a second time and felt floaty. Lenis replaces the
 * native scroll rather than chasing it, which is why it does not have that
 * problem — and it is the same library Buzz runs.
 *
 * Scroll-driven code elsewhere keeps working untouched: Lenis drives the real
 * document scroll, so `scroll` events and `getBoundingClientRect` stay
 * truthful.
 */
/**
 * The live instance, so route changes can scroll through Lenis instead of
 * fighting it. window.scrollTo moves the document, but Lenis keeps its own
 * target and eases back to it on the next frame, which undoes the jump.
 */
let instance: Lenis | null = null;

export const getLenis = (): Lenis | null => instance;

/** Scroll to the top, through Lenis when it is running. */
export const scrollToTop = (): void => {
  if (instance) {
    instance.scrollTo(0, { immediate: true });
    return;
  }
  window.scrollTo(0, 0);
};

export const SmoothScroll = (): null => {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      // Library defaults, which is what a Webflow + Lenis build like Buzz's
      // ships. Low enough to feel immediate, high enough to glide.
      lerp: 0.1,
      wheelMultiplier: 1,
      touchMultiplier: 1,
      // Touch devices already have momentum of their own; damping it twice is
      // what made the earlier attempt feel wrong.
      syncTouch: false
    });

    instance = lenis;

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      instance = null;
    };
  }, [reduced]);

  return null;
};
