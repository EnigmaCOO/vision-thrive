import { ASSETS } from '../assets';

/**
 * One page per service, after Buzz Interactive's service pages
 * (buzzinteractive.co/design-services): a big two-line heading, a scrolling
 * keyword band, four sub-services, a four-step process, sectors, related
 * work, FAQs and a closing call to action.
 *
 * Copy rules:
 *  - Every claim here is one the site already makes elsewhere or one the
 *    team can stand behind. No invented ratings, clients or testimonials.
 *  - Timelines in FAQs say "usually"; confirm them before relying on them.
 *  - Titles carry the search phrase ("... agency in Pakistan") because that
 *    is what people type and what Buzz ranks for.
 *
 * `media` with no `src` renders a branded placeholder panel. Those are the
 * slots the designer's AI films will fill (docs/asset-brief.md).
 */

export type ServiceIcon =
  | 'megaphone'
  | 'code'
  | 'bag'
  | 'pen'
  | 'clapper'
  | 'printer'
  | 'trophy'
  | 'building'
  | 'cube'
  | 'truck';

export type FamilyId =
  | 'digital-growth'
  | 'creative-production'
  | 'architecture-visualization'
  | 'technical-procurement';

export interface Media {
  src?: string;
  alt: string;
  kind?: 'image' | 'video';
  /** For a video: the still shown while it loads, and wherever a still is needed. */
  poster?: string;
  /** Screenshots and reports read better contained on a panel. */
  fit?: 'cover' | 'contain';
}

export interface ServicePage {
  slug: string;
  family: FamilyId;
  icon: ServiceIcon;
  /** Short name for menus and cards. */
  name: string;
  /** One line for menus and the services index. */
  summary: string;
  seoTitle: string;
  seoDescription: string;
  /** Two lines, Buzz-style. */
  heading: [string, string];
  intro: string;
  hero: Media;
  /** The scrolling keyword band. */
  band: string[];
  standfirst: string;
  offerings: { title: string; body: string; media: Media }[];
  process: { title: string; body: string }[];
  tools: string[];
  sectors: string[];
  /**
   * A tile with no `image` shows the banner of the page it links to, so it
   * fills itself once that banner exists. `interim` covers the gap until then.
   */
  related: { label: string; note: string; to: string; image?: string; interim?: string; imageFrom?: string }[];
  faqs: { q: string; a: string }[];
}

export const FAMILIES: { id: FamilyId; name: string; short: string; blurb: string }[] = [
  {
    id: 'digital-growth',
    name: 'Digital Growth',
    short: 'Growth',
    blurb: 'Ads that bring customers, and the websites, apps and stores that convert them.'
  },
  {
    id: 'creative-production',
    name: 'Creative & Production',
    short: 'Creative',
    blurb: 'Brands, design, film and the physical things people hold — print, gifts and trophies.'
  },
  {
    id: 'architecture-visualization',
    name: 'Architecture & 3D',
    short: '3D',
    blurb: 'Planning, design and photoreal CGI that sells a building before it exists.'
  },
  {
    id: 'technical-procurement',
    name: 'Procurement & Tenders',
    short: 'Procurement',
    blurb: 'Sourcing, tender paperwork and delivery for government and enterprise buyers.'
  }
];

const PM = (file: string) => `/media/paid-media/${file}`;

export const SERVICE_PAGES: ServicePage[] = [
  /* ---------------------------------------------------------------- */
  /* Digital Growth                                                    */
  /* ---------------------------------------------------------------- */
  {
    slug: 'digital-marketing',
    family: 'digital-growth',
    icon: 'megaphone',
    name: 'Digital Marketing & Paid Ads',
    summary: 'Meta, TikTok and Google campaigns built to bring customers, not likes.',
    seoTitle: 'Digital Marketing Agency in Pakistan — Meta, TikTok & Google Ads | Vision Thrive',
    seoDescription:
      'Performance marketing from Lahore, Dubai and New York: Meta, TikTok and Google Ads with creative testing and published results — 151,202 clicks on one report.',
    heading: ['Digital Marketing', '& Paid Ads'],
    intro:
      'We plan, make and run paid campaigns on Meta, TikTok, Google and LinkedIn — and we publish the numbers. One Google Ads report alone shows 151,202 clicks at a 5.81% click-through rate.',
    hero: {
      src: PM('gads-report-performance-totals-1600.webp'),
      alt: 'Google Ads performance totals report',
      fit: 'contain'
    },
    band: ['Digital marketing agency in Pakistan', 'Meta ads', 'TikTok ads', 'Google ads', 'Lead generation'],
    standfirst:
      'Whether you need leads this month or a brand people search for next year, we run the media, make the creative and report what it really did.',
    offerings: [
      {
        title: 'Meta & Instagram Ads',
        body: 'Campaign structure, audiences and creative built for Facebook and Instagram, with weekly testing of hooks and offers so spend moves to what converts.',
        media: { src: PM('meta-ads-manager-spend-reach-634.webp'), alt: 'Meta Ads Manager spend and reach', fit: 'contain' }
      },
      {
        title: 'TikTok Ads',
        body: 'Short vertical creative made for the feed, not resized from a TV spot. We shoot, cut and test variations until the cost per result drops.',
        media: { alt: 'TikTok campaign film' }
      },
      {
        title: 'Google Search & Performance Max',
        body: 'Search, Performance Max and YouTube campaigns tied to the conversions that matter to you — calls, bookings, forms or sales — not to clicks alone.',
        media: { src: PM('gads-creative-body-sculpting-uk-serp-1335.webp'), alt: 'Google search ad on a results page', fit: 'contain' }
      },
      {
        title: 'Funnels, Tracking & Reporting',
        body: 'Landing pages, pixel and GA4 tracking, CRM hand-off and a plain-English report each month, so you always know what a customer cost.',
        media: { src: PM('gads-creative-ghl-starboys-workflow-1059.webp'), alt: 'Lead automation workflow', fit: 'contain' }
      }
    ],
    process: [
      { title: 'Audit', body: 'We look at your accounts, site, offer and competitors, and find where money is leaking.' },
      { title: 'Plan', body: 'A written media plan: channels, budgets, audiences, creative angles and the targets we will report against.' },
      { title: 'Launch', body: 'Tracking first, then campaigns and creative. Nothing goes live without conversions being measured.' },
      { title: 'Scale', body: 'Weekly testing, monthly reporting. Budget follows results; creative is refreshed before it tires.' }
    ],
    tools: ['Meta Ads', 'TikTok Ads', 'Google Ads', 'YouTube', 'LinkedIn Ads', 'GA4', 'Looker Studio', 'GoHighLevel'],
    sectors: ['Clinics & healthcare', 'Real estate', 'Education', 'Ecommerce', 'Restaurants', 'B2B services', 'Beauty & wellness', 'Startups'],
    related: [
      { label: 'Paid media evidence', note: '29 published Google Ads captures', to: '/proof', image: PM('gads-report-usd-1-5m-impr-1200.webp') },
      { label: 'Website & app development', note: 'Pages built to convert ad traffic', to: '/services/website-app-development', image: ASSETS.projectHplOverview }
    ],
    faqs: [
      { q: 'What budget do I need to start?', a: 'It depends on the market and goal, but we will tell you honestly in the first call whether your budget can reach meaningful results — and won’t take it if it can’t.' },
      { q: 'Do you make the ad creative too?', a: 'Yes. Our design and video team makes the static and video ads, in the sizes each platform needs, and refreshes them on a schedule.' },
      { q: 'Which platforms do you run?', a: 'Meta (Facebook and Instagram), TikTok, Google Search, Performance Max, YouTube and LinkedIn. We recommend the mix after the audit, not before.' },
      { q: 'How do you report results?', a: 'A monthly report in plain language: spend, results, cost per result and what we are changing next. You keep full access to your ad accounts.' },
      { q: 'Do you work with clients outside Pakistan?', a: 'Yes — our published reports include campaigns in the UK, USA, Europe and Australia.' }
    ]
  },
  {
    slug: 'website-app-development',
    family: 'digital-growth',
    icon: 'code',
    name: 'Website & App Development',
    summary: 'Fast, custom websites and mobile apps — designed, built and launched.',
    seoTitle: 'Website & App Development Company in Pakistan | Vision Thrive',
    seoDescription:
      'Custom websites, web apps and React Native mobile apps designed and built in Lahore. Recent work: Eclipse Sun Systems, Hirra Pharmaceutical Labs, Legend Labs.',
    heading: ['Website & App', 'Development'],
    intro:
      'We design and build custom websites, portals and mobile apps that load fast, rank and turn visitors into enquiries — no templates, no page builders slowing you down.',
    hero: { src: ASSETS.projectEssOverview, alt: 'Eclipse Sun Systems website', fit: 'cover' },
    band: ['Website development company in Pakistan', 'Web apps', 'Mobile apps', 'UI/UX design', 'React & Next.js'],
    standfirst:
      'From a five-page company site to a full client portal, we take it from first sketch to launch — and look after it afterwards.',
    offerings: [
      {
        title: 'Corporate Websites',
        body: 'Custom-designed sites that explain what you do in seconds, load quickly on a phone and are built for Google from day one.',
        media: { src: ASSETS.projectHplOverview, alt: 'Hirra Pharmaceutical Laboratories website' }
      },
      {
        title: 'Web Apps & Portals',
        body: 'Dashboards, booking systems, client portals and internal tools, built in React and TypeScript with secure logins and real data behind them.',
        media: { src: ASSETS.projectEssDetail, alt: 'Eclipse Sun Systems procurement portal' }
      },
      {
        title: 'Mobile Apps',
        body: 'iOS and Android apps from one React Native codebase, so you launch on both stores without paying for two separate builds.',
        media: { src: ASSETS.projectRellioOverview, alt: 'Rellio scripture reader app' }
      },
      {
        title: 'UI/UX Design',
        body: 'Wireframes, prototypes and design systems tested with real users before a line of code is written.',
        media: { src: ASSETS.projectLegendLabsOverview, alt: 'Legend Labs interactive learning platform' }
      }
    ],
    process: [
      { title: 'Discover', body: 'Goals, audience, competitors and content. We agree what the site must achieve before we design it.' },
      { title: 'Design', body: 'Wireframes, then full designs for desktop and mobile. You approve every screen.' },
      { title: 'Build', body: 'Development with a live preview link from week one, so you watch it come together.' },
      { title: 'Launch & care', body: 'Speed, SEO and tracking checks, launch, then ongoing updates and support.' }
    ],
    tools: ['React', 'Next.js', 'TypeScript', 'React Native', 'Node.js', 'Tailwind CSS', 'Figma', 'PostgreSQL'],
    sectors: ['Pharma & healthcare', 'Education', 'Government suppliers', 'Real estate', 'SaaS', 'Faith & community', 'Professional services', 'Startups'],
    related: [
      { label: 'Selected work', note: 'ESS, HPL, Legend Labs, Rellio', to: '/work', image: ASSETS.projectLegendLabsOverview },
      { label: 'Ecommerce development', note: 'Online stores that sell', to: '/services/ecommerce-development', image: ASSETS.projectCommerce }
    ],
    faqs: [
      { q: 'How long does a website take?', a: 'A company website usually takes 3–6 weeks from approved content. Web apps and mobile apps are scoped individually.' },
      { q: 'Will I be able to edit the site myself?', a: 'Yes. We can connect a content editor so your team can update text, images and pages without a developer.' },
      { q: 'Do you build on WordPress or Shopify?', a: 'We choose the platform that fits the job. Most of our work is custom React for speed and flexibility, and we use Shopify for stores.' },
      { q: 'Do you handle hosting and domains?', a: 'We can set up and manage hosting, domains and email, or hand everything over to your team.' },
      { q: 'Is SEO included?', a: 'Every site ships with fast loading, clean structure, page titles, descriptions and a sitemap. Ongoing SEO campaigns are a separate service.' }
    ]
  },
  {
    slug: 'ecommerce-development',
    family: 'digital-growth',
    icon: 'bag',
    name: 'Ecommerce Development',
    summary: 'Online stores on Shopify and custom builds, engineered to sell.',
    seoTitle: 'Ecommerce Website Development in Pakistan — Shopify & Custom Stores | Vision Thrive',
    seoDescription:
      'Shopify and custom ecommerce stores designed and built in Pakistan: fast checkout, payment gateways, inventory sync and email flows that bring customers back.',
    heading: ['Ecommerce', 'Development'],
    intro:
      'We build online stores that load fast, check out in a few taps and keep customers coming back — on Shopify or fully custom.',
    hero: { src: ASSETS.projectCommerce, alt: 'Ecommerce storefront on laptop and phone' },
    band: ['Ecommerce development in Pakistan', 'Shopify stores', 'Custom storefronts', 'Checkout optimisation'],
    standfirst: 'Launching your first store or moving off one that has stopped growing — we design, build and grow it.',
    offerings: [
      { title: 'Shopify Stores', body: 'Custom Shopify themes and setups with the apps you actually need, payment gateways and shipping rules configured properly.', media: { alt: 'Shopify store film' } },
      { title: 'Custom Storefronts', body: 'Headless and custom builds for brands that have outgrown templates and need speed, flexibility or complex catalogues.', media: { alt: 'Custom storefront film' } },
      { title: 'Checkout & Payments', body: 'Fewer steps, local and international payment options and trust signals that reduce abandoned carts.', media: { alt: 'Checkout flow film' } },
      { title: 'Retention & Email', body: 'Abandoned-cart, welcome and win-back email flows that earn revenue while you sleep.', media: { alt: 'Email flow film' } }
    ],
    process: [
      { title: 'Plan', body: 'Catalogue, payments, shipping and the customer journey mapped before design.' },
      { title: 'Design', body: 'Store, product and checkout pages designed for mobile first.' },
      { title: 'Build', body: 'Development, product upload, payments and shipping tested end to end.' },
      { title: 'Grow', body: 'Launch, then ads, email flows and conversion tweaks to raise order value.' }
    ],
    tools: ['Shopify', 'Stripe', 'Klaviyo', 'Meta Catalog', 'Google Merchant Center', 'React'],
    sectors: ['Fashion & apparel', 'Beauty', 'Food & grocery', 'Home & living', 'Electronics', 'Gifting', 'Health supplements', 'B2B wholesale'],
    related: [
      { label: 'Digital marketing', note: 'Traffic for your new store', to: '/services/digital-marketing', image: PM('gads-report-usd-roas-rows-1408.webp') },
      { label: 'Graphic design & video', note: 'Product shots and ads', to: '/services/graphic-design-video' }
    ],
    faqs: [
      { q: 'Shopify or custom — which do I need?', a: 'Most brands start best on Shopify. Custom makes sense for very large catalogues, unusual checkout rules or heavy integrations. We will advise honestly.' },
      { q: 'Can you connect local payment gateways?', a: 'Yes, we connect the gateways available for your market and business type, alongside card payments.' },
      { q: 'Can you move my existing store?', a: 'Yes — products, customers and orders can usually be migrated, with redirects so you keep your Google rankings.' },
      { q: 'Do you upload products?', a: 'We can upload and format your catalogue, or set it up so your team can manage it easily.' }
    ]
  },

  /* ---------------------------------------------------------------- */
  /* Creative & Production                                             */
  /* ---------------------------------------------------------------- */
  {
    slug: 'branding',
    family: 'creative-production',
    icon: 'pen',
    name: 'Branding & Identity',
    summary: 'Logos, identity systems and brand guidelines that look expensive.',
    seoTitle: 'Branding Agency in Pakistan — Logo & Brand Identity Design | Vision Thrive',
    seoDescription:
      'Logo design, brand identity systems and guidelines from a Lahore, Dubai and New York studio. Strategy, typography, colour and motion — consistent across every touchpoint.',
    heading: ['Branding &', 'Identity'],
    intro:
      'A brand is the feeling people get before they read a word. We design logos, identities and guidelines that make you look like the leader in your market.',
    hero: { alt: 'Brand identity film' },
    band: ['Branding agency in Pakistan', 'Logo design', 'Brand identity', 'Brand guidelines'],
    standfirst: 'Building from scratch or refreshing what you have — strategy first, then every pixel consistent.',
    offerings: [
      { title: 'Logo & Identity Design', body: 'Logos, marks and the system around them — colour, typography and how it all behaves from a business card to a billboard.', media: { alt: 'Logo design film' } },
      { title: 'Brand Strategy', body: 'Positioning, tone of voice and the story you tell, worked out before design so the look has a reason.', media: { alt: 'Brand strategy film' } },
      { title: 'Brand Guidelines', body: 'A clear guide your team and suppliers can follow, so the brand stays consistent without you policing it.', media: { alt: 'Brand guidelines film' } },
      { title: 'Motion & Social Kits', body: 'Animated logos, social templates and motion rules that make the brand move as well as it looks.', media: { alt: 'Motion identity film' } }
    ],
    process: [
      { title: 'Research', body: 'Your market, audience and competitors — what everyone else looks like, so you don’t.' },
      { title: 'Strategy', body: 'Positioning and personality agreed in writing before any design.' },
      { title: 'Design', body: 'Concepts, refinement and the full identity system.' },
      { title: 'Roll-out', body: 'Guidelines, files in every format and support applying it everywhere.' }
    ],
    tools: ['Figma', 'Illustrator', 'Photoshop', 'After Effects', 'Cinema 4D'],
    sectors: ['Startups', 'Corporate', 'Hospitality', 'Real estate', 'Fashion', 'Healthcare', 'Education', 'Sports'],
    related: [
      { label: 'Printing & packaging', note: 'Put the brand in people’s hands', to: '/services/printing-packaging', image: ASSETS.catalogExecutiveSet },
      { label: 'Graphic design & video', note: 'Campaigns in the new look', to: '/services/graphic-design-video' }
    ],
    faqs: [
      { q: 'How long does a brand identity take?', a: 'A logo usually takes 1–2 weeks; a full identity with guidelines usually 3–5 weeks, depending on scope and feedback rounds.' },
      { q: 'What files will I receive?', a: 'Print-ready (PDF, AI, EPS) and web-ready (SVG, PNG) files in every colour version, plus the guidelines document.' },
      { q: 'Can you refresh my existing logo?', a: 'Yes. We can modernise it while keeping the recognition you have built, or start fresh if that serves you better.' },
      { q: 'Do you design in Urdu or bilingual?', a: 'Yes — we design for English, Urdu and bilingual audiences.' }
    ]
  },
  {
    slug: 'graphic-design-video',
    family: 'creative-production',
    icon: 'clapper',
    name: 'Graphic Design & Video',
    summary: 'Ads, social content, motion graphics and films that stop the scroll.',
    seoTitle: 'Graphic Design & Video Production Agency in Pakistan | Vision Thrive',
    seoDescription:
      'Graphic design, motion graphics and video production for ads and social media. Every cut and size each platform needs, made in Lahore and Dubai.',
    heading: ['Graphic Design', '& Video'],
    intro:
      'Static ads, social content, motion graphics and short films — made to a plan, in every size each platform needs, and refreshed before they go stale.',
    hero: { src: '/media/hero/hero-stream.mp4', alt: 'Vision Thrive showreel', kind: 'video', poster: ASSETS.reelGoldStar },
    band: ['Graphic design agency in Pakistan', 'Video production', 'Motion graphics', 'Social media content'],
    standfirst: 'Design that does a job: stops the scroll, explains the offer and gets the click.',
    offerings: [
      { title: 'Ad Creative', body: 'Static and animated ads for Meta, TikTok and Google, designed in sets so we can test what works.', media: { src: PM('gads-creative-body-sculpting-uk-sale-desktop-780.webp'), alt: 'Display ad creative', fit: 'contain' } },
      { title: 'Video Production', body: 'Concept, script, shoot, edit, grade and sound — from 6-second hooks to brand films.', media: { alt: 'Video production film' } },
      { title: 'Motion Graphics', body: 'Animated explainers, logo reveals and kinetic type that make a message land in seconds.', media: { alt: 'Motion graphics film' } },
      { title: 'Social Media Design', body: 'Monthly post and story designs in your brand style, planned around your calendar.', media: { src: PM('gads-creative-rozi-academy-va-360.webp'), alt: 'Social creative', fit: 'contain' } }
    ],
    process: [
      { title: 'Brief', body: 'Goal, audience, placements and what success looks like.' },
      { title: 'Concept', body: 'Ideas, scripts and storyboards for you to choose from.' },
      { title: 'Produce', body: 'Design, shoot, edit and animate — with review rounds built in.' },
      { title: 'Deliver', body: 'Every size and cut each platform needs, ready to publish.' }
    ],
    tools: ['After Effects', 'Premiere Pro', 'DaVinci Resolve', 'Illustrator', 'Figma', 'Blender'],
    sectors: ['Ecommerce', 'Food & beverage', 'Real estate', 'Education', 'Healthcare', 'Events', 'Sports', 'Tech'],
    related: [
      { label: 'Digital marketing', note: 'Put the creative to work', to: '/services/digital-marketing', image: PM('meta-ads-manager-spend-reach-634.webp') },
      { label: '3D visualization', note: 'CGI and animation', to: '/services/3d-visualization', image: ASSETS.projectArchViz }
    ],
    faqs: [
      { q: 'Can I hire you on a monthly retainer?', a: 'Yes. Monthly design and video retainers are the most common way clients work with us for social and ads.' },
      { q: 'Do you shoot on location?', a: 'Yes, we can arrange shoots, or produce with stock, animation and AI-assisted footage when a shoot isn’t needed.' },
      { q: 'How many revisions are included?', a: 'Each project includes agreed review rounds; we keep going until it is right.' },
      { q: 'Which formats do you deliver?', a: 'Every ratio the placement needs — 9:16, 1:1, 4:5 and 16:9 — plus source files on request.' }
    ]
  },
  {
    slug: 'printing-packaging',
    family: 'creative-production',
    icon: 'printer',
    name: 'Printing & Packaging',
    summary: 'Stationery, packaging, signage and event branding, produced to spec.',
    seoTitle: 'Printing & Packaging Company in Pakistan — Signage & Event Branding | Vision Thrive',
    seoDescription:
      'Corporate stationery, luxury packaging, large-format signage and exhibition branding designed and produced in Pakistan, with colour-proofed samples before print.',
    heading: ['Printing &', 'Packaging'],
    intro:
      'The things people hold say more than any ad. We design and produce stationery, packaging, signage and event branding — proofed before a single sheet is printed.',
    hero: { src: ASSETS.catalogExecutiveSet, alt: 'Executive branded gift and stationery set' },
    band: ['Printing company in Pakistan', 'Packaging design', 'Signage', 'Event branding'],
    standfirst: 'Print isn’t dead — it’s the part of your brand people keep.',
    offerings: [
      { title: 'Corporate Stationery', body: 'Business cards, letterheads, folders and presentation packs with foil, emboss and specialty papers.', media: { alt: 'Stationery film' } },
      { title: 'Luxury Packaging', body: 'Rigid boxes, sleeves and inserts designed and manufactured for products that deserve an unboxing.', media: { src: ASSETS.catalogSustainableKit, alt: 'Branded welcome kit packaging' } },
      { title: 'Large-Format & Signage', body: 'Shop signage, banners, wall graphics and vehicle branding produced to scale.', media: { alt: 'Signage film' } },
      { title: 'Exhibitions & Events', body: 'Stands, backdrops and on-site branding for trade shows, launches and ceremonies.', media: { alt: 'Exhibition film' } }
    ],
    process: [
      { title: 'Brief', body: 'Quantities, materials, finishes and deadlines agreed up front.' },
      { title: 'Design', body: 'Artwork prepared print-ready, with dielines for packaging.' },
      { title: 'Proof', body: 'Colour-calibrated proofs or samples signed off before production.' },
      { title: 'Produce & deliver', body: 'Printed, finished, checked and delivered on schedule.' }
    ],
    tools: ['Offset print', 'Digital print', 'UV flatbed', 'Foil stamping', 'Embossing', 'Die-cutting'],
    sectors: ['Corporate', 'Retail', 'Hospitality', 'Events', 'Ecommerce', 'Government'],
    related: [
      { label: 'Corporate gifts & trophies', note: 'Awards and executive gifting', to: '/services/corporate-gifts-awards-trophies', image: ASSETS.trophyT052 },
      { label: 'Branding & identity', note: 'Artwork that’s worth printing', to: '/services/branding', interim: ASSETS.reelBrandIdentity }
    ],
    faqs: [
      { q: 'What are your minimum quantities?', a: 'It depends on the item and finish. Tell us what you need and we will quote the most economical run.' },
      { q: 'Can I see a sample before the full run?', a: 'Yes — we provide proofs, and physical samples for packaging and larger orders.' },
      { q: 'Do you design the artwork too?', a: 'Yes, or we can prepare your existing artwork for print.' },
      { q: 'Do you deliver outside Lahore?', a: 'Yes, across Pakistan and internationally.' }
    ]
  },
  {
    slug: 'corporate-gifts-awards-trophies',
    family: 'creative-production',
    icon: 'trophy',
    name: 'Corporate Gifts, Awards & Trophies',
    summary: 'Official trophy supplier to the Pakistan Cricket Board.',
    seoTitle: 'Custom Trophies & Corporate Awards in Pakistan — PCB Official Supplier | Vision Thrive',
    seoDescription:
      'Bespoke trophies, corporate awards and executive gifts designed and manufactured in Pakistan. Official trophy supplier to the Pakistan Cricket Board.',
    heading: ['Trophies, Awards', '& Corporate Gifts'],
    intro:
      'We design and manufacture the trophies lifted at Pakistan Cricket Board series — and bring the same craft to corporate awards and executive gifts.',
    hero: { src: ASSETS.trophyT053, alt: 'Gold series trophy in a ceremony setting' },
    band: ['Custom trophies in Pakistan', 'PCB official supplier', 'Corporate awards', 'Executive gifts'],
    standfirst: 'From a one-off championship trophy to a hundred engraved awards — designed, sampled and finished by hand.',
    offerings: [
      { title: 'Championship Trophies', body: 'Original trophies for leagues, series and tournaments, designed around your event’s story.', media: { src: ASSETS.trophyT003, alt: 'Series trophy with team captains' } },
      { title: 'Corporate Awards', body: 'Crystal, metal and wood awards for staff, partners and annual ceremonies, engraved to order.', media: { src: ASSETS.trophyT094, alt: 'Commemorative award' } },
      { title: 'Executive Gifts', body: 'Curated gift sets and welcome kits that carry your brand into boardrooms.', media: { src: ASSETS.catalogExecutiveSet, alt: 'Executive gift set' } },
      { title: 'Design & 3D Proofing', body: 'Every piece is designed and shown in 3D before production, with a physical master sample on larger orders.', media: { src: ASSETS.trophyT052, alt: 'Gold trophy detail' } }
    ],
    process: [
      { title: 'Brief', body: 'Event, quantity, budget and the story the piece should tell.' },
      { title: 'Design', body: 'Sketches and 3D renders for approval.' },
      { title: 'Master sample', body: 'A physical 1:1 sample for orders over 25 units, signed off before production.' },
      { title: 'Produce & present', body: 'Manufacture, engraving, presentation cases and delivery.' }
    ],
    tools: ['Optical crystal', 'Anodised aluminium', 'Brass & gold plating', 'Walnut & teak', 'Fibre laser engraving', '3D renders'],
    sectors: ['Cricket & sports', 'Corporate', 'Government', 'Education', 'Events', 'Banking'],
    related: [
      { label: 'PCB trophies', note: 'The Pakistan Cricket Board commission', to: '/trophies', image: ASSETS.trophyT005 },
      { label: 'Printing & packaging', note: 'Presentation boxes and cases', to: '/services/printing-packaging', image: ASSETS.catalogSustainableKit }
    ],
    faqs: [
      { q: 'Can you design a completely original trophy?', a: 'Yes — most of our trophies are original designs, developed from your event’s story and shown in 3D before production.' },
      { q: 'Do you make a sample first?', a: 'For orders over 25 units we produce a physical 1:1 master sample, fully engraved, for sign-off before volume production.' },
      { q: 'How long does production take?', a: 'It depends on materials and quantity; tell us your event date and we will confirm a schedule before you commit.' },
      { q: 'Can you deliver internationally?', a: 'Yes, with secure packaging and presentation cases.' }
    ]
  },

  /* ---------------------------------------------------------------- */
  /* Architecture & 3D                                                 */
  /* ---------------------------------------------------------------- */
  {
    slug: 'architecture-town-planning',
    family: 'architecture-visualization',
    icon: 'building',
    name: 'Architecture & Town Planning',
    summary: 'Master plans, residential and commercial design, and approvals.',
    seoTitle: 'Architecture & Town Planning Services in Pakistan | Vision Thrive',
    seoDescription:
      'Master planning, residential and commercial architecture, and municipal submissions — designed in Lahore and Dubai, with BIM and photoreal visualisation.',
    heading: ['Architecture &', 'Town Planning'],
    intro:
      'From a single home to a full housing scheme, we plan and design spaces that work — and prepare the drawings authorities need to approve them.',
    hero: { src: ASSETS.projectArchViz, alt: 'Architectural visualisation of a modern building' },
    band: ['Architecture firm in Pakistan', 'Town planning', 'Residential design', 'Commercial design'],
    standfirst: 'Good buildings start with a good plan — and a clear picture everyone can agree on.',
    offerings: [
      { title: 'Master Planning', body: 'Site studies, layouts and phasing for housing schemes and mixed-use developments.', media: { alt: 'Master plan film' } },
      { title: 'Residential Architecture', body: 'Homes and apartments designed around how people actually live, from concept to working drawings.', media: { alt: 'Residential design film' } },
      { title: 'Commercial Architecture', body: 'Offices, retail and hospitality spaces that serve the business inside them.', media: { alt: 'Commercial design film' } },
      { title: 'Approvals & BIM', body: 'Drawings, BIM models and submissions prepared for municipal and authority approvals.', media: { alt: 'BIM model film' } }
    ],
    process: [
      { title: 'Site & brief', body: 'Site analysis, regulations and the brief agreed.' },
      { title: 'Concept', body: 'Layouts and massing options, visualised so decisions are easy.' },
      { title: 'Design development', body: 'Detailed design, materials and BIM model.' },
      { title: 'Drawings & approvals', body: 'Working drawings and authority submissions.' }
    ],
    tools: ['Revit', 'AutoCAD', 'Rhino', 'Grasshopper', 'SketchUp', 'GIS'],
    sectors: ['Housing schemes', 'Residential', 'Commercial', 'Hospitality', 'Education', 'Government'],
    related: [
      { label: '3D visualization', note: 'See it before it’s built', to: '/services/3d-visualization', image: ASSETS.projectArchViz }
    ],
    faqs: [
      { q: 'Do you handle authority approvals?', a: 'We prepare the drawings and documents authorities require and can manage the submission process.' },
      { q: 'Can you work from an existing plan?', a: 'Yes — we can develop, revise or visualise existing designs.' },
      { q: 'Do you include 3D visuals?', a: 'Yes. Every concept can be visualised in 3D, and full photoreal CGI is available from our visualisation team.' }
    ]
  },
  {
    slug: '3d-visualization',
    family: 'architecture-visualization',
    icon: 'cube',
    name: '3D Visualization & CGI',
    summary: 'Photoreal renders, walkthrough films and 360° tours that pre-sell.',
    seoTitle: '3D Architectural Visualization & CGI Animation in Pakistan | Vision Thrive',
    seoDescription:
      'Photoreal 3D renders, cinematic walkthrough animations and 360° virtual tours for developers, architects and real estate marketing — from Lahore and Dubai.',
    heading: ['3D Visualization', '& CGI'],
    intro:
      'Sell the building before it exists. Photoreal stills, cinematic walkthrough films and interactive tours that make buyers and investors say yes.',
    hero: { src: ASSETS.projectArchViz, alt: 'Photoreal architectural render' },
    band: ['3D visualization in Pakistan', 'Architectural rendering', 'CGI animation', '360° virtual tours'],
    standfirst: 'From CAD drawings to images people believe — lighting, materials and mood done properly.',
    offerings: [
      { title: 'Exterior & Interior Renders', body: 'Photoreal stills up to 8K, with accurate materials, daylight and styling.', media: { src: ASSETS.projectArchViz, alt: 'Exterior render' } },
      { title: 'Walkthrough Animations', body: 'Cinematic drone-style and interior films for launches, sales centres and social media.', media: { alt: 'Walkthrough animation film' } },
      { title: '360° Virtual Tours', body: 'Interactive tours buyers can explore on a phone or in the sales office.', media: { alt: '360 tour film' } },
      { title: 'Product & Brand CGI', body: 'Photoreal 3D for products, trophies and ads — no studio shoot needed.', media: { alt: 'Product CGI film' } }
    ],
    process: [
      { title: 'Handover', body: 'Your CAD, Revit or SketchUp files and references.' },
      { title: 'Model & light', body: 'Modelling, materials and lighting set up.' },
      { title: 'Preview', body: 'Clay and draft renders for camera and mood approval.' },
      { title: 'Final', body: 'High-resolution stills and films delivered.' }
    ],
    tools: ['Unreal Engine 5', '3ds Max', 'V-Ray', 'Corona', 'Blender', 'DaVinci Resolve'],
    sectors: ['Real estate developers', 'Architects', 'Interior designers', 'Hospitality', 'Retail', 'Product brands'],
    related: [
      { label: 'Architecture & town planning', note: 'Design and approvals', to: '/services/architecture-town-planning' },
      { label: 'Digital marketing', note: 'Launch campaigns for your project', to: '/services/digital-marketing', image: PM('gads-report-usd-829k-impr-847.webp') }
    ],
    faqs: [
      { q: 'How long do renders take?', a: 'High-resolution stills are usually delivered within 5–7 working days of receiving drawings. Walkthrough films usually take 3–5 weeks.' },
      { q: 'What files do you need?', a: 'CAD, Revit, SketchUp or Rhino files, plus material and mood references. We can also work from sketches.' },
      { q: 'Can you make content for social media?', a: 'Yes — we deliver vertical cuts and short clips alongside the main renders and films.' }
    ]
  },

  /* ---------------------------------------------------------------- */
  /* Procurement                                                       */
  /* ---------------------------------------------------------------- */
  {
    slug: 'technical-procurement',
    family: 'technical-procurement',
    icon: 'truck',
    name: 'Technical Procurement & Tenders',
    summary: 'Sourcing, tender support and delivery — 28 first-class venues served.',
    seoTitle: 'Government Tenders & Technical Procurement in Pakistan | Vision Thrive',
    seoDescription:
      'Tender preparation, equipment sourcing and delivery for government and enterprise buyers. Stadium equipment supplied to 28 first-class cricket venues in Pakistan.',
    heading: ['Procurement', '& Tenders'],
    intro:
      'We prepare compliant tender bids, source the right equipment and deliver it on site — from IT hardware to the sight screens, covers and mowers at 28 first-class cricket venues.',
    // The tender files on hand are specification sheets, not photographs,
    // so this waits for the stadium film (docs/asset-brief.md, tile 8).
    hero: { alt: 'Stadium equipment delivered under tender' },
    band: ['Government tenders in Pakistan', 'Technical procurement', 'Stadium equipment', 'IT hardware supply'],
    standfirst: 'Paperwork right, equipment right, delivered on time — that is how you win the next tender.',
    offerings: [
      { title: 'Tender Preparation', body: 'RFQ and RFP responses, technical compliance sheets and documentation prepared to the letter.', media: { alt: 'Tender documents film' } },
      { title: 'Stadium & Sports Equipment', body: 'Sight screens, covers, nets, rollers and turf machinery supplied to first-class venues.', media: { alt: 'Turf machinery film' } },
      { title: 'IT & Enterprise Hardware', body: 'Servers, networking and workstations sourced through authorised channels.', media: { alt: 'IT hardware film' } },
      { title: 'Logistics & Handover', body: 'Customs, freight, installation and on-site handover with documentation.', media: { alt: 'Delivery and handover film' } }
    ],
    process: [
      { title: 'Review', body: 'We read the tender and confirm we can meet every requirement.' },
      { title: 'Bid', body: 'Compliant documents, specifications and pricing prepared.' },
      { title: 'Source', body: 'Equipment sourced from vetted manufacturers and inspected.' },
      { title: 'Deliver', body: 'Shipped, installed and handed over with full paperwork.' }
    ],
    tools: ['OEM partners', 'Compliance sheets', 'Customs clearance', 'Freight', 'On-site installation'],
    sectors: ['Sports boards', 'Government departments', 'Universities', 'Hospitals', 'Enterprise', 'Municipalities'],
    related: [
      { label: 'Tenders & stadiums', note: '28 first-class venues served', to: '/tenders', imageFrom: 'technical-procurement' },
      { label: 'Trophies for the PCB', note: 'Official supplier', to: '/trophies', image: ASSETS.trophyT009 }
    ],
    faqs: [
      { q: 'Do you work on public-sector tenders?', a: 'Yes. We support government and enterprise tenders, from compliance documents to delivery and handover.' },
      { q: 'What have you supplied before?', a: 'Turf machinery, sight screens, covers, nets and pitch equipment across 28 first-class cricket venues in Pakistan.' },
      { q: 'Can you source equipment from abroad?', a: 'Yes — we handle international sourcing, customs and freight.' }
    ]
  }
];

export const servicePath = (slug: string) => `/services/${slug}`;

export const findService = (slug?: string) => SERVICE_PAGES.find((s) => s.slug === slug);

/** The still that stands for a service: its banner, or a video banner's poster. */
export const serviceStill = (service?: ServicePage) =>
  service ? (service.hero.kind === 'video' ? service.hero.poster : service.hero.src) : undefined;

/** What a related tile shows: its own image, else the linked page's banner, else its interim. */
export const relatedImage = (r: ServicePage['related'][number]) =>
  r.image ??
  serviceStill(findService(r.imageFrom ?? (r.to.startsWith('/services/') ? r.to.slice('/services/'.length) : undefined))) ??
  r.interim;

export const servicesInFamily = (family: FamilyId) => SERVICE_PAGES.filter((s) => s.family === family);
