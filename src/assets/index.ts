// Bundled and public asset resolver for production build reliability
export const ASSETS = {
  /** Official wordmark. The supplied artwork is white-on-black, so it ships
   *  as two keyed derivatives: ink text for light grounds, white for dark. */
  logoOnLight: '/brand/logo-on-light.png',
  logoOnDark: '/brand/logo-on-dark.png',
  /** Square star mark, cut from the wordmark, for favicons and tight slots. */
  brandMark: '/brand/mark-512.png',
  officialLogo: '/brand/logo-on-light.png',
  heroStudio: '/assets/images/hero_cinematic_studio_1794217291465.jpg',
  projectArchViz: '/assets/images/project_arch_viz_1794217291428.jpg',
  projectCommerce: '/assets/images/project_digital_commerce_1794217291679.jpg',
  projectAwards: '/assets/images/project_corporate_awards_1794217292125.jpg',
  catalogExecutiveSet: '/assets/images/catalog_executive_gift_set_1794218504233.jpg',
  catalogSustainableKit: '/assets/images/catalog_sustainable_welcome_kit_1794218503749.jpg',

  // Curated media from upload kit
  trophyT002: '/media/trophies/t002-series-trophy-setting-1280.webp',
  trophyT003: '/media/trophies/t003-series-trophy-with-captains-1280.webp',
  trophyT005: '/media/trophies/t005-series-presentation-1280.webp',
  trophyT009: '/media/trophies/t009-winning-team-1280.webp',
  trophyT029: '/media/trophies/t029-red-ball-trophy-with-captains-1280.webp',
  trophyT052: '/media/trophies/t052-gold-trophy-detail-1280.webp',
  trophyT053: '/media/trophies/t053-gold-trophy-setting-1280.webp',
  trophyT074: '/media/trophies/t074-tri-series-trophy-setting-1280.webp',
  trophyT094: '/media/trophies/t094-islamabad-united-award-1280.webp',
  trophyT097: '/media/trophies/t097-qualifier-award-detail-640.webp',

  projectEssOverview: '/media/projects/ess-screen-01-1280.webp',
  projectEssDetail: '/media/projects/ess-screen-03-1280.webp',
  projectHplOverview: '/media/projects/hpl-screen-01-1280.webp',
  projectHplDetail: '/media/projects/hpl-screen-04-1280.webp',
  projectLegendLabsOverview: '/media/projects/legendlabs-screen-01-1280.webp',
  projectLegendLabsDetail: '/media/projects/legendlabs-screen-08-1280.webp',
  projectRellioOverview: '/media/projects/rellio-screen-01-1280.webp',
  projectRellioDetail: '/media/projects/rellio-screen-10-1280.webp',

  // Completed Government Tenders Proof Documents
  tenderFieldingNets: '/assets/aistudio/WhatsApp_Image_2026-11-10_at_19.20.04_271ca162.jpeg',
  tenderFieldingNetsAlt: '/assets/aistudio/5896dfc6-67c1-4a89-9504-5cf90aebfe36_f5de2f85.JPG',
  tenderSightScreens: '/assets/aistudio/f5a81798-562e-4d8d-b975-d9eb12dfd0cc_a8099bf5.JPG',
  tenderElectricMower: '/assets/aistudio/dd7c8dba-1841-455e-82e9-70295b7c7952_2_fae37829.JPG',
  tenderElectricMowerCont: '/assets/aistudio/dd7c8dba-1841-455e-82e9-70295b7c7952_c9f38e49.JPG',
  tenderCanvasCovers: '/assets/aistudio/52ef36bb-b589-4b5f-a613-fa3bee018897_27ba6005.JPG',
  tenderPeCovers: '/assets/aistudio/3c2adaf9-e554-4159-a2a7-1d5a3d5c3f2d_9b4d7888.JPG',
  tenderManualRoller: '/assets/aistudio/28a2154b-0d77-4b69-90bd-4b12b7d6b767_a7dea332.JPG'
} as const;

