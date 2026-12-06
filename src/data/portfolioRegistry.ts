/**
 * Vision Thrive - Curation & Portfolio Data Registry
 * 
 * Sourced directly from:
 * - confirmed-scope.json (explicit owner confirmation)
 * - asset-manifest.json (curated WebP variants, observed captions)
 * - client-directory.json (client relationships and logo availability)
 * - portfolio-source-metadata.json (Abdullah Faisal founder portfolio attribution)
 * 
 * Strict boundary rules:
 * - No fake video controls or synthetic 3D rotation claims
 * - No conflating founder projects with sole Vision Thrive client engagements
 * - No transferring client certifications/government contracts to Vision Thrive
 * - Clear disclaimers for pending tournament names, years, and photo-event mapping
 */

export interface TrophyAsset {
  id: string;
  sourceFile: string;
  kind: 'trophy-photo';
  proposedUse: string;
  eventMapping: 'owner-confirmation-needed' | 'confirmed';
  title: string;
  observedCaption: string;
  displayCategory: 'pcb-flagship' | 'commissioned-archive' | 'islamabad-united';
  variants: {
    src: string;
    width: number;
    height: number;
  }[];
}

export interface DigitalProjectAsset {
  id: string;
  projectId: 'eclipse-sun-systems' | 'hpl-pharma' | 'legend-labs' | 'rellio';
  kind: 'portfolio-image';
  title: string;
  clientOrProduct: string;
  roleAndStatus: string;
  attribution: string;
  observedCaption: string;
  overviewVariant: {
    src: string;
    width: number;
    height: number;
  };
  detailVariant: {
    src: string;
    width: number;
    height: number;
  };
  scopeSummary: string;
  deliverables: string[];
  techStack: string[];
}

export interface ClientDirectoryEntry {
  id: string;
  name: string;
  url: string;
  marketAsSupplied: string;
  relationship: string;
  productionLogo: string | null;
  hasLogo: boolean;
}

// ---------------------------------------------------------------------------
// 1. Confirmed Scope Constants
// ---------------------------------------------------------------------------
export const CONFIRMED_SCOPE = {
  client: 'Pakistan Cricket Board',
  company: 'Vision Thrive',
  scope: ['design', 'manufacturing', 'delivery'],
  headline: 'Trophies for Pakistan Cricket Board',
  subheading: 'Designed, manufactured and delivered by Vision Thrive.',
  verificationNote: 'Owner-confirmed scope. Tournament names, seasons, and photo-to-match assignments are pending event mapping.',
  status: 'Published with event-mapping disclaimers'
} as const;

// ---------------------------------------------------------------------------
// 2. Trophy Assets Registry (Curated from asset-manifest.json)
// ---------------------------------------------------------------------------
export const TROPHY_ASSETS: TrophyAsset[] = [
  {
    id: 'T002',
    sourceFile: '546861418_834002635956220_9186771950878020294_n.jpg',
    kind: 'trophy-photo',
    proposedUse: 'series-trophy-setting',
    eventMapping: 'owner-confirmation-needed',
    title: 'Ceremonial Series Trophy on Plinth',
    observedCaption: 'Beveled optical crystal trophy monolith with gold-plated star insignia on ceremonial plinth.',
    displayCategory: 'pcb-flagship',
    variants: [
      { src: '/media/trophies/t002-series-trophy-setting-640.webp', width: 640, height: 960 },
      { src: '/media/trophies/t002-series-trophy-setting-1280.webp', width: 1280, height: 1920 }
    ]
  },
  {
    id: 'T003',
    sourceFile: '547380787_834002735956210_9051828708291381399_n.jpg',
    kind: 'trophy-photo',
    proposedUse: 'series-trophy-with-captains',
    eventMapping: 'owner-confirmation-needed',
    title: 'Pre-Match Captains Unveiling',
    observedCaption: 'Series captains flanking the ceremonial trophy during the pre-match media unveiling.',
    displayCategory: 'pcb-flagship',
    variants: [
      { src: '/media/trophies/t003-series-trophy-with-captains-640.webp', width: 640, height: 436 },
      { src: '/media/trophies/t003-series-trophy-with-captains-1280.webp', width: 1280, height: 873 },
      { src: '/media/trophies/t003-series-trophy-with-captains-1920.webp', width: 1920, height: 1309 }
    ]
  },
  {
    id: 'T005',
    sourceFile: '550468581_840206245335859_4918504203765885582_n.jpg',
    kind: 'trophy-photo',
    proposedUse: 'series-presentation',
    eventMapping: 'owner-confirmation-needed',
    title: 'Championship Trophy Presentation',
    observedCaption: 'On-stage tournament presentation ceremony handing the sculpted trophy to the winning captain.',
    displayCategory: 'pcb-flagship',
    variants: [
      { src: '/media/trophies/t005-series-presentation-640.webp', width: 640, height: 419 },
      { src: '/media/trophies/t005-series-presentation-1280.webp', width: 1280, height: 838 }
    ]
  },
  {
    id: 'T009',
    sourceFile: '550835572_840206218669195_6681476602057602844_n.jpg',
    kind: 'trophy-photo',
    proposedUse: 'winning-team',
    eventMapping: 'owner-confirmation-needed',
    title: 'Winning Team Celebration',
    observedCaption: 'Champions celebrating with the bespoke crystal series trophy following the final match.',
    displayCategory: 'pcb-flagship',
    variants: [
      { src: '/media/trophies/t009-winning-team-640.webp', width: 640, height: 333 },
      { src: '/media/trophies/t009-winning-team-1280.webp', width: 1280, height: 666 }
    ]
  },
  {
    id: 'T029',
    sourceFile: '592410328_902076372482179_7577429074030950204_n.jpg',
    kind: 'trophy-photo',
    proposedUse: 'red-ball-trophy-with-captains',
    eventMapping: 'owner-confirmation-needed',
    title: 'Red-Ball Test Series Trophy',
    observedCaption: 'Sculpted test cricket series trophy with red-ball crown element presented by opposing captains.',
    displayCategory: 'commissioned-archive',
    variants: [
      { src: '/media/trophies/t029-red-ball-trophy-with-captains-640.webp', width: 640, height: 522 },
      { src: '/media/trophies/t029-red-ball-trophy-with-captains-1280.webp', width: 1280, height: 1044 },
      { src: '/media/trophies/t029-red-ball-trophy-with-captains-1920.webp', width: 1920, height: 1566 }
    ]
  },
  {
    id: 'T052',
    sourceFile: '656628668_995514563138359_8217014417150469133_n.jpg',
    kind: 'trophy-photo',
    proposedUse: 'gold-trophy-detail',
    eventMapping: 'owner-confirmation-needed',
    title: 'Gold Trophy Monolith Detail',
    observedCaption: 'Macro photograph of hand-finished 24k gold-plated filigree and crystal body chamfering.',
    displayCategory: 'commissioned-archive',
    variants: [
      { src: '/media/trophies/t052-gold-trophy-detail-640.webp', width: 640, height: 522 },
      { src: '/media/trophies/t052-gold-trophy-detail-1280.webp', width: 1280, height: 1044 }
    ]
  },
  {
    id: 'T053',
    sourceFile: '657162687_995514593138356_920703340481790065_n.jpg',
    kind: 'trophy-photo',
    proposedUse: 'gold-trophy-setting',
    eventMapping: 'owner-confirmation-needed',
    title: 'Gold Cup Ceremony Setting',
    observedCaption: 'Golden chalice cup trophy on dark obsidian pedestal prepared for matchday presentation.',
    displayCategory: 'commissioned-archive',
    variants: [
      { src: '/media/trophies/t053-gold-trophy-setting-640.webp', width: 640, height: 427 },
      { src: '/media/trophies/t053-gold-trophy-setting-1280.webp', width: 1280, height: 854 },
      { src: '/media/trophies/t053-gold-trophy-setting-1920.webp', width: 1920, height: 1281 }
    ]
  },
  {
    id: 'T074',
    sourceFile: '833061526_1161133889909758_8029815743671875906_n.jpg',
    kind: 'trophy-photo',
    proposedUse: 'tri-series-trophy-setting',
    eventMapping: 'owner-confirmation-needed',
    title: 'Tri-Series Geometric Trophy',
    observedCaption: 'Geometric three-pillar championship trophy honoring tri-nation tournament series.',
    displayCategory: 'commissioned-archive',
    variants: [
      { src: '/media/trophies/t074-tri-series-trophy-setting-640.webp', width: 640, height: 759 },
      { src: '/media/trophies/t074-tri-series-trophy-setting-1280.webp', width: 1280, height: 1519 }
    ]
  },
  {
    id: 'T094',
    sourceFile: 'ISB United.jpg',
    kind: 'trophy-photo',
    proposedUse: 'islamabad-united-award',
    eventMapping: 'owner-confirmation-needed',
    title: 'Islamabad United Commemorative Award',
    observedCaption: 'Custom franchise recognition trophy featuring Islamabad United crest and polished base.',
    displayCategory: 'islamabad-united', // Kept separate as instructed
    variants: [
      { src: '/media/trophies/t094-islamabad-united-award-640.webp', width: 640, height: 640 },
      { src: '/media/trophies/t094-islamabad-united-award-1280.webp', width: 1280, height: 1280 },
      { src: '/media/trophies/t094-islamabad-united-award-1920.webp', width: 1920, height: 1920 }
    ]
  },
  {
    id: 'T097',
    sourceFile: 'WhatsApp Image 2026-11-10 at 2.02.13 AM.jpeg',
    kind: 'trophy-photo',
    proposedUse: 'qualifier-award-detail',
    eventMapping: 'owner-confirmation-needed',
    title: 'Circular Qualifier Medallion Plaque',
    observedCaption: 'Close-up tactile capture of hand-engraved circular metal medallion award with radial fluting.',
    displayCategory: 'commissioned-archive',
    variants: [
      { src: '/media/trophies/t097-qualifier-award-detail-640.webp', width: 640, height: 853 }
    ]
  }
];

// ---------------------------------------------------------------------------
// 3. Digital Projects Registry (4 Selected Works with Source & Role Distinctions)
// ---------------------------------------------------------------------------
export const DIGITAL_PROJECTS: DigitalProjectAsset[] = [
  {
    id: 'eclipse-sun-systems',
    projectId: 'eclipse-sun-systems',
    kind: 'portfolio-image',
    title: 'Eclipse Sun Systems (ESS)',
    clientOrProduct: 'Eclipse Sun Systems',
    roleAndStatus: 'Corporate website delivered; procurement portal in development',
    attribution: 'Founder portfolio (Abdullah Faisal); role distinction preserved',
    observedCaption: 'Eclipse Sun Systems corporate website homepage and hardware procurement solution architecture',
    overviewVariant: {
      src: '/media/projects/ess-screen-01-1280.webp',
      width: 1280,
      height: 713
    },
    detailVariant: {
      src: '/media/projects/ess-screen-03-1280.webp',
      width: 1280,
      height: 722
    },
    scopeSummary: 'Front-end design and architecture for a public-sector technology procurement provider, featuring federal trust indicators and hardware sourcing specifications.',
    deliverables: [
      'Corporate Homepage with Federal Credibility Hierarchy',
      'IT Hardware Sourcing & Server Rack Architecture Overview',
      'Clean Specification Index and Inbound RFQ Intake Flow'
    ],
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript']
  },
  {
    id: 'hpl-pharma',
    projectId: 'hpl-pharma',
    kind: 'portfolio-image',
    title: 'Hirra Pharmaceutical Laboratories (HPL)',
    clientOrProduct: 'Hirra Pharma Labs',
    roleAndStatus: 'Corporate website delivered; veterinary formulation directory',
    attribution: 'Founder portfolio (Abdullah Faisal); role distinction preserved',
    observedCaption: 'Hirra Pharmaceutical Laboratories homepage and 71-product interactive catalog grid',
    overviewVariant: {
      src: '/media/projects/hpl-screen-01-1280.webp',
      width: 1280,
      height: 724
    },
    detailVariant: {
      src: '/media/projects/hpl-screen-04-1280.webp',
      width: 1280,
      height: 725
    },
    scopeSummary: 'Corporate web presence and responsive 71-item veterinary medicine catalog with category filters, dosage forms, and pharmaceutical manufacturing facilities overview.',
    deliverables: [
      'GMP Manufacturing Facility & Laboratory Overview',
      '71-Product Searchable Veterinary Medication Index',
      'Dosage Form Filtering (Liquid, Powder, Injectable, Bolus)'
    ],
    techStack: ['React', 'TypeScript', 'Responsive CSS', 'Product Filtering Engine']
  },
  {
    id: 'legend-labs',
    projectId: 'legend-labs',
    kind: 'portfolio-image',
    title: 'Legend Labs Interactive Platform',
    clientOrProduct: 'Legend Labs',
    roleAndStatus: 'Interactive educational prototype & character engine',
    attribution: 'Founder portfolio (Abdullah Faisal); prototype status preserved',
    observedCaption: 'Legend Labs art faculty landing screen and Albert Einstein interactive character lab stage',
    overviewVariant: {
      src: '/media/projects/legendlabs-screen-01-1280.webp',
      width: 1280,
      height: 719
    },
    detailVariant: {
      src: '/media/projects/legendlabs-screen-08-1280.webp',
      width: 1280,
      height: 723
    },
    scopeSummary: 'Next-generation educational interface prototype pairing historical luminaries (Da Vinci, Einstein, Curie) with interactive science and mathematics canvas simulations.',
    deliverables: [
      'Master Artist & Scientist Faculty Navigation',
      'Interactive Character Lab Interface with Audio Guidance',
      'Draggable Mathematics & Physics Puzzle Stage'
    ],
    techStack: ['Interactive WebGL/Canvas', 'React', 'Audio Engine', 'Physics Choreography']
  },
  {
    id: 'rellio',
    projectId: 'rellio',
    kind: 'portfolio-image',
    title: 'Rellio Sacred Scripture Reader',
    clientOrProduct: 'Rellio Digital Product',
    roleAndStatus: 'Independent sacred scripture reading product in development',
    attribution: 'Founder portfolio (Abdullah Faisal); independent product in development',
    observedCaption: 'Rellio scripture library overview and mobile reader welcome interface (verified: library overview, not a 3D map)',
    overviewVariant: {
      src: '/media/projects/rellio-screen-01-1280.webp',
      width: 1280,
      height: 732
    },
    detailVariant: {
      src: '/media/projects/rellio-screen-10-1280.webp',
      width: 1280,
      height: 2618
    },
    scopeSummary: 'Digital sacred literature reading environment focusing on distraction-free typographic rendering, chapter table of contents, and cross-platform reading continuity.',
    deliverables: [
      'Bespoke Illuminated Manuscript & Book Typography Grid',
      'Chapter & Surah Table of Contents Sidebar',
      'Mobile-Optimized Clean Reading Experience'
    ],
    techStack: ['React', 'Custom Typography Engine', 'Responsive PWA Reader']
  }
];

// ---------------------------------------------------------------------------
// 4. Client Directory (from client-directory.json, deduplicated & verified)
// ---------------------------------------------------------------------------
export const CLIENT_DIRECTORY: ClientDirectoryEntry[] = [
  { id: 'client-01', name: 'Top Notch Flooring', url: 'https://tnremodelingflorida.com', marketAsSupplied: 'USA', relationship: 'Portfolio Client List', productionLogo: null, hasLogo: false },
  { id: 'client-02', name: 'Receipt Hunter', url: 'https://construction.receipt-hunter.com', marketAsSupplied: 'USA', relationship: 'Portfolio Client List', productionLogo: null, hasLogo: false },
  { id: 'client-03', name: 'Heritage Hound', url: 'https://getheritagehound.com', marketAsSupplied: 'USA', relationship: 'Portfolio Client List', productionLogo: null, hasLogo: false },
  { id: 'client-04', name: 'Bodies Boutique', url: 'https://bodiesboutique.com', marketAsSupplied: 'USA', relationship: 'Portfolio Client List', productionLogo: null, hasLogo: false },
  { id: 'client-05', name: 'Baldwins Consulting', url: 'https://baldwinsconsulting.com', marketAsSupplied: 'International', relationship: 'Portfolio Client List', productionLogo: null, hasLogo: false },
  { id: 'client-06', name: 'Kennedy Coaching', url: 'https://kennedycoaching.net', marketAsSupplied: 'Australia', relationship: 'Portfolio Client List', productionLogo: null, hasLogo: false },
  { id: 'client-07', name: 'Hauptsache', url: 'https://hauptsache.at', marketAsSupplied: 'Austria & Germany', relationship: 'Portfolio Client List', productionLogo: null, hasLogo: false },
  { id: 'client-08', name: 'Zodiac Supplementation', url: 'https://zodiacsupplementation.com', marketAsSupplied: 'USA', relationship: 'Portfolio Client List', productionLogo: null, hasLogo: false },
  { id: 'client-09', name: 'CoosjeBright', url: 'https://coosjebright.com', marketAsSupplied: 'Netherlands', relationship: 'Portfolio Client List', productionLogo: null, hasLogo: false },
  { id: 'client-10', name: 'Sandoll', url: 'https://sandoll.ca', marketAsSupplied: 'USA / Canada', relationship: 'Portfolio Client List (Text Name Only)', productionLogo: null, hasLogo: false },
  { id: 'client-11', name: 'Black Magick Matters', url: 'https://www.blackmagickmatters.com', marketAsSupplied: 'USA', relationship: 'Portfolio Client List', productionLogo: null, hasLogo: false },
  { id: 'client-12', name: 'Human Trusted', url: 'https://humantrusted.io', marketAsSupplied: 'USA', relationship: 'Portfolio Client List', productionLogo: null, hasLogo: false },
  { id: 'client-13', name: 'Yasaman Luxe', url: 'https://www.yasamanluxe.com', marketAsSupplied: 'Germany', relationship: 'Portfolio Client List', productionLogo: null, hasLogo: false },
  { id: 'client-14', name: 'Mainstreet', url: 'https://www.mainst.biz', marketAsSupplied: 'Canada', relationship: 'Portfolio Client List', productionLogo: null, hasLogo: false },
  { id: 'client-15', name: 'University Kia', url: 'https://www.universitykia.com', marketAsSupplied: 'USA', relationship: 'Portfolio Client List (Text Name Only)', productionLogo: null, hasLogo: false }
];

// ---------------------------------------------------------------------------
// 5. Unresolved Content Register (Explicit gaps maintained for transparency)
// ---------------------------------------------------------------------------
export const UNRESOLVED_CONTENT_REGISTER = [
  'PCB Tournament names, years, and photo-to-event assignments are pending owner mapping.',
  'Individual trophy photographs are displayed as curated specimens without asserting unconfirmed event ties.',
  'Islamabad United trophy (T094) is catalogued separately from the PCB flagship commission.',
  'Founder portfolio assets (ESS, HPL, Legend Labs, Rellio) are labeled with their exact delivery/prototype statuses.',
  'Client directory items are presented as verified names with consistent typography pending vector logo provision.',
  'Composite slide image_1bbe15de.png is strictly excluded from public display due to conflicting metrics.'
] as const;
