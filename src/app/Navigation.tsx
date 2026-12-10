import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LEGACY_HASH_MAP } from './routes';
import { useDocumentMeta } from './useDocumentMeta';
import { scrollToTop } from '../motion/SmoothScroll';

/**
 * Two things every multi-page SPA needs and neither comes for free.
 *
 * 1. Links already shared point at the old single-page anchors — /#services,
 *    /#paid-media and so on. Those must land on the route that now holds that
 *    content rather than an empty homepage.
 * 2. React Router keeps the scroll position across navigations, so moving from
 *    the foot of one page to another opens it halfway down.
 */
export const Navigation = (): null => {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  useDocumentMeta();

  // Redirect the retired hash anchors.
  useEffect(() => {
    if (!hash) return;
    const target = LEGACY_HASH_MAP[hash];
    if (target && target !== pathname) {
      navigate(target, { replace: true });
    }
  }, [hash, pathname, navigate]);

  // Start each page at the top, unless the visitor asked for an anchor.
  // Routed through Lenis: a bare window.scrollTo is eased back to Lenis's own
  // target on the next frame.
  useEffect(() => {
    if (hash) return;
    scrollToTop();
  }, [pathname, hash]);

  return null;
};
