/**
 * The site's routes, in nav order, plus the hash anchors they replace.
 *
 * Phase A of docs/landing-redesign-plan.md: the homepage was 30.1 screens
 * because every section lived on it. Each section now has a route. Nothing is
 * deleted and no section changed — only where it lives.
 */

export interface RouteDef {
  path: string;
  /** Short label for the top bar. */
  label: string;
  /** Longer label for the mobile drawer. */
  longLabel: string;
  /** Hash anchors that used to reach this content, for redirecting old links. */
  legacyHashes: string[];
  /** Hidden from the top bar but still routed. */
  navHidden?: boolean;
}

export const ROUTES: RouteDef[] = [
  {
    path: '/services',
    label: 'Services',
    longLabel: 'Capabilities & Divisions',
    legacyHashes: ['#services']
  },
  {
    path: '/work',
    label: 'Work',
    longLabel: 'Selected Digital Work',
    legacyHashes: ['#work']
  },
  {
    path: '/proof',
    label: 'Proof',
    longLabel: 'Google Ads Evidence',
    legacyHashes: ['#paid-media']
  },
  {
    path: '/trophies',
    label: 'Trophies',
    longLabel: 'PCB Flagship & Awards Collection',
    legacyHashes: ['#flagship', '#catalog']
  },
  {
    path: '/tenders',
    label: 'Tenders',
    longLabel: 'Government Tenders & Stadiums',
    legacyHashes: ['#tenders']
  },
  {
    path: '/studio',
    label: 'Studio',
    longLabel: 'How We Operate',
    legacyHashes: []
  },
  {
    path: '/contact',
    label: 'Contact',
    longLabel: 'Global Hubs & Contact',
    legacyHashes: ['#offices']
  }
];

/** Old single-page anchors → the route that now holds that content. */
export const LEGACY_HASH_MAP: Record<string, string> = ROUTES.reduce(
  (map, route) => {
    route.legacyHashes.forEach((hash) => {
      map[hash] = route.path;
    });
    return map;
  },
  { '#showreel': '/' } as Record<string, string>
);
