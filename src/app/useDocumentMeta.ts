import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { absoluteUrl, metaFor, normalisePath, SITE_NAME } from './meta';

/** Create the tag if it is missing, then set its content. */
const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setLink = (rel: string, href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

/**
 * Keeps the document's title, description, canonical and share tags in step
 * with the route.
 *
 * This half serves browsers, bookmarks, history and crawlers that execute
 * JavaScript. It does nothing for link-preview scrapers, which read the raw
 * HTML and never run the app — those are served by the static files that
 * scripts/prerender-meta.mjs writes at build time. Both read the same table
 * in meta.ts, so they cannot drift.
 */
export const useDocumentMeta = (): void => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = metaFor(pathname);
    // Canonical must not vary by trailing slash, or /trophies and /trophies/
    // declare themselves as two pages.
    const url = absoluteUrl(normalisePath(pathname));
    const image = absoluteUrl(meta.image);

    document.title = meta.title;
    setMeta('meta[name="description"]', 'name', 'description', meta.description);
    setLink('canonical', url);

    setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', url);
    setMeta('meta[property="og:image"]', 'property', 'og:image', image);
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME);

    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image);

    // Structured data follows the route; a page without any drops the
    // previous page's rather than inheriting it.
    let ld = document.getElementById('route-ld');
    if (meta.jsonLd) {
      if (!ld) {
        ld = document.createElement('script');
        ld.id = 'route-ld';
        ld.setAttribute('type', 'application/ld+json');
        document.head.appendChild(ld);
      }
      ld.textContent = JSON.stringify(meta.jsonLd);
    } else {
      ld?.remove();
    }
  }, [pathname]);
};
