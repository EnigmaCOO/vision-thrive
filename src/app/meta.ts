/**
 * Per-route metadata.
 *
 * Phase D of docs/landing-redesign-plan.md. Before the split there was one
 * title for the whole site, so nothing could rank for "architectural
 * visualisation Lahore" and "corporate trophies Pakistan" separately. Seven
 * routes want seven titles.
 *
 * This file is the single source for both halves of the job: the hook that
 * updates the document on navigation, and scripts/prerender-meta.mjs, which
 * writes a static HTML file per route at build time so that crawlers and
 * link-preview scrapers — which do not run our JavaScript — see the right
 * tags in the raw response.
 */

import { SERVICE_PAGES, FAMILIES } from '../data/servicePages';

export const SITE_URL = 'https://visionthrive.co';
export const SITE_NAME = 'Vision Thrive';

export interface PageMeta {
  title: string;
  description: string;
  /**
   * The share image, site-root-relative; made absolute for og:image, which
   * requires it. These are the 1200x630 JPEGs from scripts/og-images.mjs,
   * not the WebP the page itself renders: preview scrapers are not browsers
   * and LinkedIn in particular is unreliable with WebP.
   */
  image: string;
  /** Structured data for search engines, written into the prerendered head. */
  jsonLd?: object[];
}

const DEFAULT_IMAGE = '/og/home.jpg';

const ORG = { '@type': 'Organization', name: 'Vision Thrive', url: 'https://visionthrive.co' };

/** Share image per service family, from the cards that already exist. */
const FAMILY_OG: Record<string, string> = {
  'digital-growth': '/og/work.jpg',
  'creative-production': '/og/trophies.jpg',
  'architecture-visualization': '/og/studio.jpg',
  'technical-procurement': DEFAULT_IMAGE
};

/**
 * One entry per service page, generated from src/data/servicePages.ts so
 * the menu, the page and its search listing cannot disagree. Each carries
 * Service and FAQPage structured data: the FAQ is what lets Google show
 * expandable questions under the result, which Buzz's pages get.
 */
const SERVICE_META: Record<string, PageMeta> = Object.fromEntries(
  SERVICE_PAGES.map((s) => [
    `/services/${s.slug}`,
    {
      title: s.seoTitle,
      description: s.seoDescription,
      image: s.slug === 'corporate-gifts-awards-trophies' ? '/og/trophies.jpg' : FAMILY_OG[s.family],
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.name,
          serviceType: s.name,
          category: FAMILIES.find((f) => f.id === s.family)?.name,
          description: s.seoDescription,
          provider: ORG,
          areaServed: ['Pakistan', 'United Arab Emirates', 'United States'],
          url: `https://visionthrive.co/services/${s.slug}`
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: s.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        }
      ]
    }
  ])
);

export const PAGE_META: Record<string, PageMeta> = {
  '/': {
    title: 'Vision Thrive — Creative & Technology Studio | Trophies, Web, Paid Media',
    description:
      'A full-service creative and technology studio across New York, Dubai and Lahore. Eleven disciplines, from Pakistan Cricket Board trophies to paid media with published evidence.',
    image: DEFAULT_IMAGE
  },
  '/services': {
    title: 'Services — Digital Marketing, Web, Branding, 3D & Trophies | Vision Thrive',
    description:
      'Ten services under one roof: Meta, TikTok and Google ads, websites and apps, ecommerce, branding, design and video, printing, trophies, architecture, 3D CGI and procurement.',
    image: '/og/studio.jpg'
  },
  '/work': {
    title: 'Selected Work — Websites, Portals & Products | Vision Thrive',
    description:
      'Corporate websites, client portals and product prototypes we designed and shipped, including Eclipse Sun Systems, Hirra Pharmaceutical Laboratories and Legend Labs.',
    image: '/og/work.jpg'
  },
  '/proof': {
    title: 'Paid Media Evidence — 151,202 Clicks, Verified | Vision Thrive',
    description:
      'A published archive of 29 Google Ads captures with their reporting periods, caveats and provenance. One report shows 151,202 clicks, 2,603,774 impressions and a 5.81% click-through rate.',
    image: DEFAULT_IMAGE
  },
  '/trophies': {
    title: 'Corporate Trophies & Awards — PCB Official Supplier | Vision Thrive',
    description:
      'Bespoke trophy design and manufacture, including the Pakistan Cricket Board commission, plus a catalogue of corporate awards, plaques and executive gifting.',
    image: '/og/trophies.jpg'
  },
  '/tenders': {
    title: 'Government Tenders & Stadium Equipment — 28 Venues | Vision Thrive',
    description:
      'Public-sector tender support and certified turf machinery, sight screens, covers and pitch systems delivered across 28 first-class cricket venues in Pakistan.',
    image: DEFAULT_IMAGE
  },
  '/studio': {
    title: 'About Vision Thrive — Creative & Technology Studio in Lahore, Dubai & New York',
    description:
      'Who we are: one team for marketing, design, technology, 3D and production — official trophy supplier to the Pakistan Cricket Board, with work across 28 first-class venues.',
    image: '/og/studio.jpg'
  },
  '/contact': {
    title: 'Contact — New York, Dubai & Lahore | Vision Thrive',
    description:
      'Start a project with Vision Thrive. Three strategic hubs across the Americas, MENA and South Asia, with unbroken 24-hour execution.',
    image: DEFAULT_IMAGE
  },
  ...SERVICE_META
};

/**
 * The host serves the prerendered file for /trophies at /trophies/, so the
 * path the app sees carries a trailing slash. Without normalising it the
 * lookup missed, the homepage entry was used as the fallback, and the
 * client-side hook overwrote the correct prerendered title with the
 * homepage's — actively worse than doing nothing.
 */
export const normalisePath = (pathname: string): string => {
  if (pathname.length > 1 && pathname.endsWith('/')) return pathname.replace(/\/+$/, '');
  return pathname || '/';
};

/** Unknown paths render the homepage, so they should describe it. */
export const metaFor = (pathname: string): PageMeta =>
  PAGE_META[normalisePath(pathname)] ?? PAGE_META['/'];

export const absoluteUrl = (pathOrUrl: string): string =>
  pathOrUrl.startsWith('http') ? pathOrUrl : `${SITE_URL}${pathOrUrl}`;
