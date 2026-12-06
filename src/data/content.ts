import { ServiceItem, ProjectItem, CatalogItem, OfficeLocation } from '../types';
import { ASSETS } from '../assets';

export const SERVICE_FAMILIES = [
  {
    id: 'digital-growth',
    name: 'Digital Growth',
    subtitle: 'Performance marketing, web architecture & commerce engines designed for measurable pipeline',
    count: '03 Divisions'
  },
  {
    id: 'creative-production',
    name: 'Creative & Production',
    subtitle: 'Brand identity, bespoke awards, luxury corporate gifting & precision printing',
    count: '03 Divisions'
  },
  {
    id: 'architecture-visualization',
    name: 'Architecture & Visualization',
    subtitle: 'Spatial master planning, schematic design & photorealistic architectural CGI animation',
    count: '02 Divisions'
  },
  {
    id: 'technical-procurement',
    name: 'Technical Solutions & Procurement',
    subtitle: 'Enterprise IT sourcing, public tender RFQ/RFP support & hardware lifecycle coordination',
    count: '01 Division'
  }
] as const;

export const SERVICES: ServiceItem[] = [
  // Family 1: Digital Growth
  {
    id: 'digital-marketing',
    name: 'Digital Marketing & Paid Media',
    family: 'digital-growth',
    tagline: 'Precision ad engines driving qualified pipeline, not vanity impressions.',
    description: 'Full-funnel digital campaigns operating across Meta, Google Ads, TikTok, Reddit, Snapchat, LinkedIn, and Microsoft Advertising with closed-loop CRM attribution.',
    deliverables: [
      'Omnichannel Paid Media Strategy & Media Buying',
      'Continuous Creative Iteration & Video Hooks',
      'Closed-Loop CRM & HubSpot/Salesforce Attribution',
      'Conversion Rate Optimization (CRO) & Funnel Sprints'
    ],
    channelsOrTech: ['Meta Ads', 'Google Ads', 'TikTok', 'LinkedIn', 'Reddit Ads', 'Microsoft Bing', 'GA4 / BigQuery'],
    metrics: '+140% Inbound Pipeline (Representative Client Target)'
  },
  {
    id: 'website-development',
    name: 'Website & Mobile Systems',
    family: 'digital-growth',
    tagline: 'High-performance React/Next.js web applications and React Native mobile apps.',
    description: 'Custom digital engineering from ground-up architectural design, headless CMS integration, server-side APIs, and modern React Native cross-platform applications.',
    deliverables: [
      'Next.js & React Server Components Applications',
      'React Native Cross-Platform Mobile Apps (iOS & Android)',
      'Headless CMS & High-Throughput REST/GraphQL APIs',
      'Applied AI Agents & RAG Knowledge Retrieval Pipelines'
    ],
    channelsOrTech: ['React', 'Next.js', 'TypeScript', 'Node.js', 'React Native', 'Cloud Run / GCP', 'PostgreSQL'],
    metrics: '99.9% Production SLA Architecture'
  },
  {
    id: 'ecommerce-solutions',
    name: 'Ecommerce Solutions & Architecture',
    family: 'digital-growth',
    tagline: 'Direct-to-consumer and B2B digital storefronts engineered for high conversions.',
    description: 'Architecting flagship commerce experiences on Shopify Plus, custom headless storefronts, and automated inventory sync with ERP backbones.',
    deliverables: [
      'Custom Shopify Plus & Headless Architecture',
      'One-Page Checkout Optimization & Internationalization',
      'ERP / WMS Real-Time Inventory & Order Sync',
      'Automated Klaviyo Lifecycle & Retention Flows'
    ],
    channelsOrTech: ['Shopify Plus', 'Hydrogen / Remix', 'Stripe', 'Klaviyo', 'Sanity CMS', 'Algolia'],
    metrics: '3.8x Target ROAS Optimization'
  },

  // Family 2: Creative & Production
  {
    id: 'creative-studio',
    name: 'Creative Studio & Brand Identity',
    family: 'creative-production',
    tagline: 'Distinctive visual identities and art direction that commands market authority.',
    description: 'We develop cohesive brand systems: typography, color science, editorial design guidelines, bespoke iconography, and 3D motion language for modern leaders.',
    deliverables: [
      'Comprehensive Brand Strategy & Positioning Guides',
      'Custom Typography, Wordmark & Logo Systems',
      'Motion Design & Kinetic Social Toolkits',
      'Packaging Architecture & Visual Merchandise'
    ],
    channelsOrTech: ['Figma', 'Adobe Creative Cloud', 'Cinema 4D', 'After Effects', 'Design Tokens'],
    metrics: 'Cohesive Design Tokens Across 14 Touchpoints'
  },
  {
    id: 'graphic-design-video',
    name: 'Graphic Design & Video Production',
    family: 'creative-production',
    tagline: 'Static and motion assets built to feed a paid plan, not to sit in a folder.',
    description: 'Design and video production run against a written media plan: concepts, storyboards, edit, grade and sound, delivered in the cuts and ratios each placement actually needs.',
    deliverables: [
      'Campaign Art Direction & Key Visual Systems',
      'Short-Form Video, Motion Graphics & Edit',
      'Platform Cutdowns and Aspect-Ratio Variants',
      'Written Paid Execution Plan & Creative Testing Matrix'
    ],
    channelsOrTech: ['After Effects', 'Premiere Pro', 'Illustrator', 'Figma', 'Blender', 'DaVinci Resolve'],
    metrics: 'Creative refreshed on a fixed test cadence per campaign'
  },
  {
    id: 'printing-branding',
    name: 'Printing & Large-Format Branding',
    family: 'creative-production',
    tagline: 'Industrial-grade offset, digital, and architectural exhibition production.',
    description: 'Turnkey physical production from embossed corporate stationery and luxury retail packaging to grand-scale environmental vinyls and architectural banners.',
    deliverables: [
      'Rigid Box & Luxury Retail Packaging Fabrication',
      'Large-Format Environmental & Trade Show Booths',
      'Embossed, Foil-Stamped & Custom Stationery Suites',
      'Color-Calibrated Industrial Proofing & Material Selection'
    ],
    channelsOrTech: ['Offset Press', 'UV Flatbed', 'Eco-Solvent Print', 'Foil Stamping', 'Die-Cut Tooling'],
    metrics: 'Precision Calibration with Zero Tolerances'
  },
  {
    id: 'gifts-awards-trophies',
    name: 'Corporate Gifts, Awards & Trophies',
    family: 'creative-production',
    tagline: 'Bespoke crystal, anodized metal awards, and curated executive gift hampers.',
    description: 'Original commemorative awards, engraved crystal trophies, and sustainable corporate gifting kits designed and manufactured to honor milestone achievements.',
    deliverables: [
      'Architectural Sculpted Crystal & Precision Metal Trophies',
      'VIP Welcome & Boardroom Gifting Collections',
      'Laser-Engraved Personalization & Presentation Cases',
      'Global Dispatch & Secure White-Glove Packaging'
    ],
    channelsOrTech: ['Optical Crystal', 'Anodized Aircraft Aluminum', 'Walnut & Teak Hardwood', 'Fiber Laser'],
    metrics: 'Physical 1:1 Master Prototype Sign-off Included'
  },

  // Family 3: Architecture & Visualization
  {
    id: 'architecture-town-planning',
    name: 'Architecture & Town Planning',
    family: 'architecture-visualization',
    tagline: 'Sustainable spatial planning, residential designs, and commercial developments.',
    description: 'From master plan feasibility studies and zoning regulatory filings to detailed structural schematics, blending environmental harmony with functional modernism.',
    deliverables: [
      'Urban Master Planning & Site Feasibility Studies',
      'Residential & Commercial Schematic Architecture',
      'Zoning, Building Code & Municipality Submissions',
      'BIM Modeling & Sustainable Environmental Analysis'
    ],
    channelsOrTech: ['Autodesk Revit', 'AutoCAD', 'Rhino', 'Grasshopper', 'GIS Spatial Mapping'],
    metrics: 'Master Plan Zoning & Regulatory Compliance'
  },
  {
    id: '3d-visualization-animation',
    name: '3D Architectural Visualization & CGI',
    family: 'architecture-visualization',
    tagline: 'Cinematic CGI renders, virtual walkthroughs, and spatial animations.',
    description: 'Bringing unbuilt developments to life with photorealistic lighting, accurate material textures, immersive interactive 360 virtual tours, and cinematic film.',
    deliverables: [
      'Photorealistic Exterior & Interior Stills (8K Resolution)',
      'Cinematic Camera Drone Walkthrough Animations',
      'Interactive 360 Web-Based Virtual Showrooms',
      'Accurate Daylight & Atmospheric Simulation'
    ],
    channelsOrTech: ['Unreal Engine 5', '3ds Max / V-Ray', 'Corona Renderer', 'Blender', 'DaVinci Resolve'],
    metrics: '8K Photorealistic Rendering Pipeline'
  },

  // Family 4: Technical Solutions & Procurement
  {
    id: 'technical-procurement',
    name: 'Technical Solutions & Procurement',
    family: 'technical-procurement',
    tagline: 'Government & enterprise technology sourcing, RFQ/RFP support, and turnkey delivery.',
    description: 'Comprehensive supply chain facilitation: hardware sourcing, tender documentation review, vendor qualification, compliance clearance, and multi-country logistics.',
    deliverables: [
      'Formal RFQ / RFP Tender Preparation & Document Sourcing',
      'Enterprise Server, Networking & Workstation Supply',
      'Audited Vendor Due Diligence & Contract Negotiation',
      'End-to-End Customs, Air/Sea Freight & On-Site Handover'
    ],
    channelsOrTech: ['Enterprise ERP', 'Direct OEM Tier-1 Accounts', 'ITAR/Export Compliance', 'Mil-Spec Logistics'],
    metrics: 'End-to-End Compliance Verification'
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'the-cantilever-pavilion',
    title: 'The Cantilever Coast Pavilion',
    client: 'Mariner Developments [Concept Showcase]',
    serviceId: '3d-visualization-animation',
    category: 'Architecture & CGI',
    heroImage: ASSETS.projectArchViz,
    metric: '94% Pre-Sold',
    metricLabel: 'Off-plan projection target',
    challenge: 'High-stakes luxury residential showcase needing photorealistic architectural CGI assets to demonstrate spatial balance 18 months prior to structural completion.',
    solution: 'Engineered an Unreal Engine 5 virtual walkthrough and 8K atmospheric dusk renders with physics-based glass reflections and Mediterranean dusk illumination.',
    outcome: 'Demonstrated concept feasibility and produced complete marketing package for international roadshows.',
    technologies: ['Unreal Engine 5', 'Corona Renderer', 'Photogrammetry', '3ds Max'],
    duration: '6 Weeks'
  },
  {
    id: 'aurora-luxe-flagship',
    title: 'Aurora Luxe Global E-Commerce',
    client: 'Aurora Haute Joaillerie [Concept Showcase]',
    serviceId: 'ecommerce-solutions',
    category: 'Digital Growth',
    heroImage: ASSETS.projectCommerce,
    metric: '+184% Speed Lift',
    metricLabel: 'Sub-second mobile interaction benchmark',
    challenge: 'High-ticket luxury eCommerce storefront requiring sub-second catalog transitions and fluid international checkout flows.',
    solution: 'Engineered headless Next.js frontend with optimized edge caching, dynamic currency conversion, and streamlined one-tap checkout.',
    outcome: 'Achieved 680ms global TTFB and verified zero checkout friction across mobile and desktop devices.',
    technologies: ['Next.js', 'Shopify Plus API', 'Tailwind CSS', 'Stripe'],
    duration: '8 Weeks'
  },
  {
    id: 'vanguard-crystalline-awards',
    title: 'Vanguard Global Monolith Trophy',
    client: 'Vanguard Summit [Bespoke Prototype]',
    serviceId: 'gifts-awards-trophies',
    category: 'Creative Production',
    heroImage: ASSETS.projectAwards,
    metric: '120 Units',
    metricLabel: 'Pilot prototype specifications',
    challenge: 'Client required an avant-garde physical trophy that married aerospace-grade materials with museum-level hand craftsmanship for industry leadership.',
    solution: 'Designed an asymmetric dual-prism monolith combining 99.8% pure optical K9 crystal with precision CNC-machined matte black anodized 6061 aircraft aluminum.',
    outcome: 'Physical prototype approved with zero tolerance errors and bespoke laser-etched serial numbering.',
    technologies: ['K9 Optical Crystal', 'CNC 5-Axis Milling', 'Anodized 6061 Aluminum', 'Fiber Laser'],
    duration: '4 Weeks'
  },
  {
    id: 'apex-creative-headquarters',
    title: 'Vision Studio Creative Command',
    client: 'Vision Thrive Internal Production',
    serviceId: 'creative-studio',
    category: 'Creative Production',
    heroImage: ASSETS.heroStudio,
    metric: '24/7 Engine',
    metricLabel: 'Tri-continental follow-the-sun workflow',
    challenge: 'Enterprises require agility without sacrificing strategic rigor or creative polish across multi-channel campaign sprints.',
    solution: 'Integrated operating model pairing strategic direction in New York, architecture in Dubai, and software engineering in Lahore.',
    outcome: 'Continuous project execution with guaranteed 24-hour scoping turnaround.',
    technologies: ['Cloud Workflow', 'Continuous Delivery', 'Collaborative Design System'],
    duration: 'Ongoing'
  }
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'crystal-monolith',
    name: 'The Obsidian & K9 Crystal Monolith',
    category: 'crystal',
    material: 'K9 Optical Crystal & Polished Black Obsidian',
    description: 'Precision-beveled geometric sculpture with internal sub-surface 3D laser engraving and custom velvet presentation box.',
    moq: '10 Units',
    leadTime: '10–14 Days',
    image: ASSETS.projectAwards
  },
  {
    id: 'aircraft-aluminum-trophy',
    name: 'Aero-Apex CNC Milled Metal Award',
    category: 'metal-wood',
    material: 'Anodized 6061 Billet Aluminum & Solid American Walnut',
    description: 'Engineered for technological excellence and summit recognition. Features dual-tone chamfered edges with tactile weight.',
    moq: '25 Units',
    leadTime: '14–18 Days',
    image: ASSETS.projectAwards
  },
  {
    id: 'executive-leather-deskset',
    name: 'The Sovereign Executive Gift Hamper',
    category: 'luxury-gifts',
    material: 'Full-Grain Leather, Solid Brass Pen & Wireless Charging Deskpad',
    description: 'Curated corporate gifting set packaged in custom debossed magnetic-closure gift boxes for C-suite clients.',
    moq: '25 Sets',
    leadTime: '7–12 Days',
    image: ASSETS.catalogExecutiveSet
  },
  {
    id: 'sustainable-bamboo-suite',
    name: 'Verdant Eco-Corporate Welcome Kit',
    category: 'sustainable',
    material: 'FSC-Certified Bamboo, Recycled Sea-Glass & Seeded Paper',
    description: 'Carbon-neutral onboarding suite with thermal insulated flask, bamboo notebook, and seeded plantable cards.',
    moq: '50 Sets',
    leadTime: '10–15 Days',
    image: ASSETS.catalogSustainableKit
  }
];

export const GLOBAL_OFFICES: OfficeLocation[] = [
  {
    city: 'New York',
    country: 'United States',
    timezone: 'America/New_York',
    timeOffset: -5,
    address: 'Madison Avenue corridor, New York, NY (Representative Office)',
    phone: '+1 (212) 890-4120',
    email: 'contact@visionthrive.com',
    status: 'Americas Strategic Partnerships Hub'
  },
  {
    city: 'Dubai',
    country: 'United Arab Emirates',
    timezone: 'Asia/Dubai',
    timeOffset: 4,
    address: 'Marina Plaza, Dubai Marina, UAE (Representative Office)',
    phone: '+971 4 582 9900',
    email: 'contact@visionthrive.com',
    status: 'MENA & Architecture CGI Hub'
  },
  {
    city: 'Lahore',
    country: 'Pakistan',
    timezone: 'Asia/Karachi',
    timeOffset: 5,
    address: 'Gulberg Greens Executive Tower, Lahore (Engineering Labs)',
    phone: '+92 42 3578 4000',
    email: 'contact@visionthrive.com',
    status: 'Software Development & Technical Labs'
  }
];

export const CLIENT_LOGOS = [
  'Mariner Real Estate [Concept]',
  'Apex Global Defense [Concept]',
  'Aurora Joaillerie [Concept]',
  'Vertex Logistics [Concept]',
  'NexaTech Industrial [Concept]',
  'Solis Sovereign Capital [Concept]'
];

export const VERIFIED_METRICS = [
  { value: '24h', label: 'Guaranteed Scoping Turnaround' },
  { value: '4 Families', label: 'Integrated Capabilities' },
  { value: '09', label: 'Specialized Service Divisions' },
  { value: '3 Hubs', label: 'USA · UAE · Pakistan Operations' }
];

export const FAQS = [
  {
    question: 'How does Vision Thrive coordinate across the USA, UAE, and Pakistan?',
    answer: 'We run a coordinated follow-the-sun model. Strategic leadership and client partner management are coordinated through New York and Dubai, while specialized software engineering, architectural BIM, and production operate through our facilities in Dubai and Lahore. This delivers continuous turnaround with dedicated quality oversight.'
  },
  {
    question: 'What is the typical turnaround for architectural 3D CGI and animations?',
    answer: 'Standard high-resolution 8K stills are delivered within 5–7 business days from CAD/Revit handover. Full cinematic walkthrough animations (60–90 seconds) typically require 3–5 weeks depending on spatial scale, landscape complexity, and custom 3D asset modeling.'
  },
  {
    question: 'Can you handle formal government tenders and technical RFQs?',
    answer: 'Yes. Our Technical Solutions & Procurement division supports both private enterprise and public-sector tenders. We prepare compliant technical specification compliance sheets, source authorized OEM equipment, manage bonded customs clearance, and execute lifecycle deliveries.'
  },
  {
    question: 'Do you offer custom prototyping for Corporate Awards before mass production?',
    answer: 'Yes. For trophy and packaging orders exceeding 25 units, we produce a single physical 1:1 master sample with full laser etching and presentation case for physical sign-off prior to volume fabrication.'
  },
  {
    question: 'What is your technology stack for custom web and mobile engineering?',
    answer: 'Our production architecture utilizes TypeScript, React 19, Express Node.js, Tailwind CSS, and Cloud Run. For cross-platform mobile products, we engineer performant React Native applications that share type definitions and design tokens with web frontends.'
  }
];
