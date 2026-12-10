import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

/**
 * Claim the scroll position before the browser restores it.
 *
 * On reload and on back, the browser puts the page back where it was. The
 * homepage hero is a 170vh scroll-scrubbed track, so a restored position of
 * even a few hundred pixels meant arriving with the unfold already part-done
 * — and a restore of a screen and a half meant the effect was never seen at
 * all.
 *
 * This has to run at module scope, not in an effect: by the time React has
 * mounted and effects have run, the restore is already queued, which is why
 * setting it inside the app did not hold.
 */
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
if (!window.location.hash) {
  window.scrollTo(0, 0);
  // The restore can still land after first paint, so retake the top once the
  // load event has passed.
  window.addEventListener(
    'load',
    () => {
      if (!window.location.hash) window.scrollTo(0, 0);
    },
    { once: true }
  );
}

createRoot(document.getElementById('root')!).render(<App />);
