import { ASSETS } from '../assets';

export interface VenueAllocation {
  sr: number;
  region: string;
  city: string;
  ground: string;
  units: number;
}

export interface TenderSpec {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface GovernmentTender {
  id: string;
  code: string;
  title: string;
  shortName: string;
  category: string;
  classification: string;
  totalUnits: number;
  unitLabel: string;
  venueCount: number;
  headlineSpec: string;
  summary: string;
  engineeringDetails: string[];
  specs: TenderSpec[];
  materials: string[];
  documentImages: Array<{
    title: string;
    src: string;
    description: string;
  }>;
  venues: VenueAllocation[];
  visual3dType: 'roller' | 'mower' | 'peCover' | 'canvasCover' | 'sightScreen' | 'fieldingNets';
  accentColor: string;
}

export const GOVERNMENT_TENDERS: GovernmentTender[] = [
  {
    id: 'manual-roller-2000kg',
    code: 'TEN-PCB-ROLR-2T',
    title: '2000 KG Heavy-Duty Manual Pitch Roller',
    shortName: '2-Ton Pitch Roller',
    category: 'First-Class Turf Compaction',
    classification: 'Heavy Pitch Machinery & Engineering',
    totalUnits: 8,
    unitLabel: 'Complete 2-Ton Units',
    venueCount: 8,
    headlineSpec: '2000 KG Load Capacity · 80mm Solid Shaft · 36" Drum Diameter',
    summary: 'Engineered and manufactured for First-Class cricket wickets requiring precision compaction, smooth soil compaction across moisture gradients, and dual-direction ball-bearing action.',
    engineeringDetails: [
      'Twin cylindrical heavy drum: 36" (914mm) diameter with 48" to 60" ground contact face.',
      'Outer cylinder plate thickness: 16mm to 22mm calibrated hot-rolled structural steel.',
      'Core 80mm machined solid shaft mounted in universal self-aligning ball bearing housings.',
      'Center internal reinforcement plate: 12" diameter × 25mm thickness with center double tube filling.',
      'Full 10-foot balanced T-handle constructed from 2–3" heavy-gauge tubing (8/10G) with dual-action articulation.',
      'Adjustable 3mm full-width scraper / cleaner plate to maintain continuous turf release.'
    ],
    specs: [
      { label: 'Weight Capacity', value: '2000 KG (2.0 Metric Tonnes)', highlight: true },
      { label: 'Shaft Diameter', value: '80 mm solid forged shaft', highlight: true },
      { label: 'Drum Dimensions', value: '36" Diameter × 48" / 60" Length' },
      { label: 'Wall Thickness', value: '16 mm to 22 mm seamless shell' },
      { label: 'Bearing Type', value: 'Both-side Ball Bearing with Universal Bracket' },
      { label: 'Center Plate', value: '12" Dia × 25 mm thick reinforced disk' },
      { label: 'Handle Construction', value: '10 Ft balanced dual-action T-handle (2-3" 8/10G)' },
      { label: 'Cleaning Plate', value: '3 mm adjustable scraper plate with brass fittings' },
      { label: 'Ballast Ingress', value: 'One-side sealable filling port for calibrated liquid/sand ballast' }
    ],
    materials: [
      'Hot-Rolled Structural Carbon Steel (16-22mm)',
      'Machined 80mm Alloy Shaft',
      'Heavy-Duty Self-Aligning Universal Ball Bearings',
      'Anti-Corrosive Industrial Primer & Deep Petrol Enamel'
    ],
    documentImages: [
      {
        title: '2000 KG Manual Pitch Roller Official Technical Specifications',
        src: ASSETS.tenderManualRoller,
        description: 'Certified government procurement schedule showing 8 first-class venues, 2-ton load specs, 80mm shaft diameter, and dimensional tolerances.'
      }
    ],
    venues: [
      { sr: 1, region: 'Islamabad', city: 'Islamabad', ground: 'F9 Park Cricket Ground', units: 1 },
      { sr: 2, region: 'Islamabad', city: 'Islamabad', ground: 'Bani Gala Cricket Ground', units: 1 },
      { sr: 3, region: 'Abbottabad', city: 'Abbottabad', ground: 'Abbottabad University Cricket Ground', units: 1 },
      { sr: 4, region: 'Peshawar', city: 'Swat', ground: 'Swat Cricket Ground', units: 1 },
      { sr: 5, region: 'Faisalabad', city: 'Mianwali', ground: 'Mianwali Cricket Stadium', units: 1 },
      { sr: 6, region: 'Faisalabad', city: 'Sargodha', ground: 'Sports Stadium Sargodha', units: 1 },
      { sr: 7, region: 'Multan', city: 'Multan', ground: 'Qasim Bagh Stadium', units: 1 },
      { sr: 8, region: 'Lahore', city: 'Lahore', ground: 'Aashiana Cricket Ground', units: 1 }
    ],
    visual3dType: 'roller',
    accentColor: '#CEA25A'
  },
  {
    id: 'electric-mower-24in',
    code: 'TEN-PCB-MOW-24E',
    title: '24" Electric Precision Pitch & Outfield Mower',
    shortName: '24" Electric Mower',
    category: 'Precision Turf Cutting',
    classification: 'Electric Ground-Care & Outfield Machinery',
    totalUnits: 12,
    unitLabel: '24-Inch Mowers',
    venueCount: 12,
    headlineSpec: '2 HP Industrial Motor · 6-Blade Precision Cylinder · Dual Aluminium Rollers',
    summary: 'Delivered for First-Class cricket wicket preparation, featuring high-torque 2 HP motor, 6-blade hardened cutter reel, calibrated 2.5-inch cutting height adjustment, and fly-roller clutch transmission.',
    engineeringDetails: [
      '24-inch (610mm) effective cutting width with micro-grooved bottom bedknife.',
      'Cutter cylinder: 6 spiral blades forged from heat-treated alloy tool steel for surgical grass shears.',
      'Single bottom bedknife blade made of specialized fine-machined alloy iron.',
      'Industrial 2 HP heavy-duty continuous electric motor with overload safety circuit.',
      'High-durability 4mm imported steel chassis with complete bearing seal system.',
      'Dual rear aluminium drive rollers (9" diameter) providing turf striping and traction without soil rutting.',
      'Complete chain circle drive with dual gear ratio system (9T/D – 15T/D).',
      'Nylon transport wheels on both sides, quick-folding handle, and reinforced steel grass collection box.'
    ],
    specs: [
      { label: 'Cutting Width', value: '24 Inches (610 mm)', highlight: true },
      { label: 'Motor Rating', value: '2 HP Heavy-Duty Electric Motor', highlight: true },
      { label: 'Cutter Blades', value: '06 Spiral Blades (Special Hardened Material)', highlight: true },
      { label: 'Bottom Blade', value: '01 Fine bottom blade of high-grade specialized iron' },
      { label: 'Drive & Clutch', value: 'Fly roller and clutch system with complete chain circle' },
      { label: 'Gearbox', value: 'Double gear system (9T/D – 15T/D)' },
      { label: 'Rear Rollers', value: '02 Aluminium rollers (9-inch diameter)' },
      { label: 'Chassis Body', value: '4 mm imported body sheet steel' },
      { label: 'Height Adjustment', value: 'Fully adjustable cutting mechanism with 2.5-inch pipe' },
      { label: 'Warranty & Support', value: '01 Year Comprehensive Industrial Warranty' }
    ],
    materials: [
      'Imported 4mm Sheet Steel Chassis',
      'Hardened High-Carbon Alloy Cutting Blades',
      'Cast Aluminium Rear 9-inch Rollers',
      'Reinforced Nylon Transport Hubs'
    ],
    documentImages: [
      {
        title: '24" Electric Mower Technical Specification Sheet (Part 1)',
        src: ASSETS.tenderElectricMower,
        description: 'Detailed specification outlining motor rating, cutter cylinders, dual gear ratios, and initial 7 venue allocations.'
      },
      {
        title: '24" Electric Mower Venue Allocation Continuation (Part 2)',
        src: ASSETS.tenderElectricMowerCont,
        description: 'Schedule confirming 12 total units across first-class grounds including Aashiana Lahore, Abbasia RYK, and Mir Wais Peshawar.'
      }
    ],
    venues: [
      { sr: 1, region: 'Islamabad', city: 'Islamabad', ground: 'Diamond Cricket Ground', units: 1 },
      { sr: 2, region: 'Islamabad', city: 'Islamabad', ground: 'National Cricket Ground', units: 1 },
      { sr: 3, region: 'Islamabad', city: 'Islamabad', ground: 'F9 Park Cricket Ground', units: 1 },
      { sr: 4, region: 'Islamabad', city: 'Islamabad', ground: 'Bani Gala Cricket Ground', units: 1 },
      { sr: 5, region: 'Peshawar', city: 'Swat', ground: 'Swat Cricket Ground', units: 1 },
      { sr: 6, region: 'Faisalabad', city: 'Mianwali', ground: 'Mianwali Cricket Stadium', units: 1 },
      { sr: 7, region: 'Faisalabad', city: 'Sargodha', ground: 'Sports Stadium Sargodha', units: 1 },
      { sr: 8, region: 'Sialkot', city: 'Gujranwala', ground: 'Jinnah Stadium Gujranwala', units: 1 },
      { sr: 9, region: 'Sialkot', city: 'Sheikhupura', ground: 'Sheikhupura Cricket Stadium', units: 1 },
      { sr: 10, region: 'Lahore', city: 'Lahore', ground: 'Aashiana Cricket Ground', units: 1 },
      { sr: 11, region: 'Bahawalpur', city: 'Rahim Yar Khan', ground: 'Abbasia Sports Complex', units: 1 },
      { sr: 12, region: 'Peshawar', city: 'Peshawar', ground: 'Mir Wais Cricket Ground', units: 1 }
    ],
    visual3dType: 'mower',
    accentColor: '#CEA25A'
  },
  {
    id: 'pe-covers-100x120',
    code: 'TEN-PCB-COV-PE100',
    title: '100 ft × 120 ft PE (Polyethylene) Mega Pitch Covers',
    shortName: '100×120 PE Mega Covers',
    category: 'All-Weather Stadium Pitch Protection',
    classification: 'Full-Wicket Synthetic Membrane Systems',
    totalUnits: 22,
    unitLabel: 'Mega Ground Covers',
    venueCount: 15,
    headlineSpec: '100 ft × 120 ft (12,000 sq ft) · 180 GSM Heavy-Duty Polyethylene · UV-Stabilized',
    summary: 'Massive full-square stadium pitch protection blankets engineered to shield the primary wicket block and surrounding run-ups from torrential monsoon deluges across 15 premier venues.',
    engineeringDetails: [
      'Expansive 100 ft × 120 ft footprint covering 12,000 square feet per single continuous sheet.',
      'Fabricated from 180 GSM virgin high-density polyethylene (HDPE) with low-density polyethylene (LDPE) double lamination.',
      '100% waterproof barrier withstands hydrostatic head pressure during heavy precipitation.',
      'High-level UV stabilization prevents degradation, brittle tears, and discoloration under intense subtropical sunlight.',
      'Reinforced hemmed perimeters with internal rope core and rustproof brass grommets spaced every 3 feet for storm anchoring.',
      'Lightweight yet puncture-resistant construction allows rapid 4-man rapid deployment protocol in under 3 minutes.'
    ],
    specs: [
      { label: 'Overall Dimensions', value: '100 ft × 120 ft (30.48 m × 36.58 m)', highlight: true },
      { label: 'Surface Coverage', value: '12,000 Sq. Ft. per cover', highlight: true },
      { label: 'Weight Rating', value: '180 GSM (Grams per Square Metre)', highlight: true },
      { label: 'Material', value: 'High-Density Polyethylene (PE) with dual lamination' },
      { label: 'Waterproofing', value: '100% Impenetrable Hydrostatic Membrane' },
      { label: 'UV Resistance', value: 'UV Stabilized against severe thermal breakdown' },
      { label: 'Reinforcement', value: 'Ultrasonic heat-welded seams + rope-reinforced outer hem' },
      { label: 'Handling Weight', value: 'Optimized rapid-response deployment (approx 200 kg)' }
    ],
    materials: [
      '180 GSM High-Density Polyethylene (HDPE)',
      'Dual-Sided Extruded LDPE Film',
      'Solid Brass Anchor Eyelets',
      'Rot-Resistant Polypropylene Perimeter Rope'
    ],
    documentImages: [
      {
        title: 'PE (Polyethylene) Pitch Covers Official Specifications',
        src: ASSETS.tenderPeCovers,
        description: 'Tender specification specifying 100 ft × 120 ft size, 180 GSM rating, and distribution across 15 venues totaling 22 units.'
      }
    ],
    venues: [
      { sr: 1, region: 'Islamabad', city: 'Islamabad', ground: 'F9 Park Cricket Ground', units: 2 },
      { sr: 2, region: 'Islamabad', city: 'Islamabad', ground: 'Bani Gala Cricket Ground', units: 2 },
      { sr: 3, region: 'Islamabad', city: 'Islamabad', ground: 'Shalimar Cricket Ground', units: 2 },
      { sr: 4, region: 'Larkana', city: 'Sukkur', ground: 'Cricket Ground Sukkur', units: 1 },
      { sr: 5, region: 'Faisalabad', city: 'Mianwali', ground: 'Mianwali Cricket Stadium', units: 2 },
      { sr: 6, region: 'Faisalabad', city: 'Sargodha', ground: 'Sports Stadium Sargodha', units: 2 },
      { sr: 7, region: 'Multan', city: 'Sahiwal', ground: 'Quaid e Azam Stadium', units: 1 },
      { sr: 8, region: 'Multan', city: 'Burewala', ground: 'Burewala Cricket Ground', units: 1 },
      { sr: 9, region: 'Multan', city: 'Multan', ground: 'Qasim Bagh Stadium', units: 2 },
      { sr: 10, region: 'Bahawalpur', city: 'Rahim Yar Khan', ground: 'Abbasia Sports Complex', units: 1 },
      { sr: 11, region: 'Bahawalpur', city: 'Bahawalpur', ground: 'Dring Stadium', units: 1 },
      { sr: 12, region: 'Hyderabad', city: 'Hyderabad', ground: 'Niaz Stadium', units: 1 },
      { sr: 13, region: 'Quetta', city: 'Quetta', ground: 'PDMA Cricket Ground', units: 1 },
      { sr: 14, region: 'AJK', city: 'Muzaffarabad', ground: 'Muzaffarabad Cricket Stadium', units: 1 },
      { sr: 15, region: 'Lahore', city: 'Lahore', ground: 'LCCA Cricket Ground', units: 2 }
    ],
    visual3dType: 'peCover',
    accentColor: '#CEA25A'
  },
  {
    id: 'canvas-covers-20x80',
    code: 'TEN-PCB-COV-CNV80',
    title: '20 ft × 80 ft Canvas Pitch Covers (300 GSM Heavy-Duty)',
    shortName: '20×80 Canvas Covers',
    category: 'Breathable Match-Day Wicket Protection',
    classification: 'Heavy Canvas Pitch Barrier Systems',
    totalUnits: 104,
    unitLabel: 'Heavy Canvas Covers',
    venueCount: 28,
    headlineSpec: '20 ft × 80 ft (1,600 sq ft) · 300 GSM Heavy Cotton/Duck Canvas · 104 Units Nationwide',
    summary: 'Delivered nationwide across all 28 First-Class venues (4 units per venue) to provide moisture regulation, rapid weather shielding, and turf condensation mitigation between active innings.',
    engineeringDetails: [
      '20 ft × 80 ft dimension tailored to envelop standard 22-yard pitch plus bowling creases.',
      'Heavy-duty 300 GSM cotton-duck canvas with water-repellent wax/chemical treatment.',
      'Breathable weave prevents soil sweating and boiling under morning heat, preserving wicket firmness.',
      'Reinforced perimeter hems double-stitched with rot-proof bonded polyester thread.',
      'Heavy brass eyelets with perimeter grab-loops every 5 feet for fast handling by groundsmen.',
      'Supplied in complete sets of 4 units per ground (104 total units) for complete square protection.'
    ],
    specs: [
      { label: 'Size per Unit', value: '20 ft × 80 ft (6.10 m × 24.38 m)', highlight: true },
      { label: 'Fabric Density', value: '300 GSM Heavy-Duty Canvas', highlight: true },
      { label: 'Total Units Supplied', value: '104 Units (4 per venue nationwide)', highlight: true },
      { label: 'Weather Proofing', value: 'UV Stabilised, Waterproof & Mildew-Resistant' },
      { label: 'Breathability', value: 'Vapor-permeable to prevent turf condensation' },
      { label: 'Tensile Strength', value: 'Industrial warp and weft breaking strength > 1200 N' },
      { label: 'Fasteners', value: 'Continuous heavy brass eyelets & reinforced corner patches' }
    ],
    materials: [
      '300 GSM Heavy Cotton Canvas Duck',
      'Fluorocarbon Water-Repellent Treatment',
      'UV-Stabilised Pigments',
      'Industrial Anti-Rot Polyester Thread'
    ],
    documentImages: [
      {
        title: 'Canvas Pitch Cover (300 GSM) Tender Document',
        src: ASSETS.tenderCanvasCovers,
        description: 'Complete 28-venue schedule allocating 4 canvas covers to every first-class ground in Pakistan (104 total).'
      }
    ],
    venues: [
      { sr: 1, region: 'Islamabad', city: 'Islamabad', ground: 'Diamond Cricket Ground', units: 4 },
      { sr: 2, region: 'Islamabad', city: 'Islamabad', ground: 'National Cricket Ground', units: 4 },
      { sr: 3, region: 'Islamabad', city: 'Islamabad', ground: 'F9 Park Cricket Ground', units: 4 },
      { sr: 4, region: 'Islamabad', city: 'Islamabad', ground: 'Bani Gala Cricket Ground', units: 4 },
      { sr: 5, region: 'Islamabad', city: 'Islamabad', ground: 'Shalimar Cricket Ground', units: 4 },
      { sr: 6, region: 'Abbottabad', city: 'Haripur', ground: 'Railway Ground Haripur', units: 4 },
      { sr: 7, region: 'Abbottabad', city: 'Swabi', ground: 'Gohati Ground Swabi', units: 4 },
      { sr: 8, region: 'Abbottabad', city: 'Abbottabad', ground: 'Abbottabad University Cricket Ground', units: 4 },
      { sr: 9, region: 'Peshawar', city: 'Charsadda', ground: 'Ashfaq Stadium', units: 4 },
      { sr: 10, region: 'Larkana', city: 'Sukkur', ground: 'Cricket Ground Sukkur', units: 4 },
      { sr: 11, region: 'Sialkot', city: 'Narowal', ground: 'Cricket Stadium Narowal', units: 4 },
      { sr: 12, region: 'Peshawar', city: 'Swat', ground: 'Swat Cricket Ground', units: 4 },
      { sr: 13, region: 'Faisalabad', city: 'Mianwali', ground: 'Mianwali Cricket Stadium', units: 4 },
      { sr: 14, region: 'Faisalabad', city: 'Sargodha', ground: 'Sports Stadium Sargodha', units: 4 },
      { sr: 15, region: 'Sialkot', city: 'Gujranwala', ground: 'Jinnah Stadium Gujranwala', units: 4 },
      { sr: 16, region: 'Sialkot', city: 'Sheikhupura', ground: 'Sheikhupura Cricket Stadium', units: 4 },
      { sr: 17, region: 'Multan', city: 'Sahiwal', ground: 'Quaid e Azam Stadium', units: 4 },
      { sr: 18, region: 'Multan', city: 'Burewala', ground: 'Burewala Cricket Ground', units: 4 },
      { sr: 19, region: 'Multan', city: 'Multan', ground: 'Qasim Bagh Stadium', units: 4 },
      { sr: 20, region: 'Lahore', city: 'Lahore', ground: 'Aashiana Cricket Ground', units: 4 },
      { sr: 21, region: 'Bahawalpur', city: 'Rahim Yar Khan', ground: 'Abbasia Sports Complex', units: 4 },
      { sr: 22, region: 'Bahawalpur', city: 'Bahawalpur', ground: 'Dring Stadium', units: 4 },
      { sr: 23, region: 'Hyderabad', city: 'Hyderabad', ground: 'Niaz Stadium', units: 4 },
      { sr: 24, region: 'Quetta', city: 'Quetta', ground: 'PDMA Cricket Ground', units: 4 },
      { sr: 25, region: 'AJK', city: 'Muzaffarabad', ground: 'Muzaffarabad Cricket Stadium', units: 4 },
      { sr: 26, region: 'Peshawar', city: 'Peshawar', ground: 'Mir Wais Cricket Ground', units: 4 },
      { sr: 27, region: 'Faisalabad', city: 'Bakhar', ground: 'Cricket Stadium Bakhar', units: 4 },
      { sr: 28, region: 'Lahore', city: 'Lahore', ground: 'LCCA Cricket Ground', units: 4 }
    ],
    visual3dType: 'canvasCover',
    accentColor: '#CEA25A'
  },
  {
    id: 'sight-screens-25x13',
    code: 'TEN-PCB-SCR-25X13',
    title: '25 ft × 13 ft Mobile Sight Screens with B&W Canvas',
    shortName: 'Mobile Sight Screens',
    category: 'Stadium Visual Infrastructure',
    classification: 'Architectural Sight-Line & Optical Frameworks',
    totalUnits: 52,
    unitLabel: '13 Pairs (52 Screens)',
    venueCount: 11,
    headlineSpec: '25 ft Length × 13 ft Height · Mild Steel Tubular Truss · 4 Pneumatic Tyres',
    summary: 'Fabricated mobile sight screen structures with dual interchangeable Black & White canvas cloths, allowing rapid switching between red-ball (First-Class Quaid-e-Azam Trophy) and white-ball (List-A & T20) match fixtures.',
    engineeringDetails: [
      'Substantial structural truss: 25 ft (7.62 m) length, 13 ft (3.96 m) height, and 5 ft (1.52 m) stabilizing base depth.',
      'Frame engineered from 3 screen panels of mild steel (M.S.) round pipe for structural rigidity against wind shear.',
      'Heavy M.S. angle section and tubular base frame counterbalanced to withstand high wind loads without tipping.',
      'Running chassis fitted with 4 heavy-duty pneumatic air-tube tyres and articulated steering handlebar.',
      'Dual interchangeable canvas cloths: 2 Black and 2 White supplied for each sight screen (52 cloths total).',
      'UV-stabilized, high-opacity matte finish fabric eliminating glare and reflection for batsmen and televised cameras.'
    ],
    specs: [
      { label: 'Overall Dimensions', value: 'Length 25 ft × Height 13 ft × Width 5 ft', highlight: true },
      { label: 'Screen Panels', value: '03 Screen panels made of mild steel (M.S.) round pipe', highlight: true },
      { label: 'Base Construction', value: 'M.S. Angle Section / M.S. Round Pipe heavy base' },
      { label: 'Mobility Wheels', value: '04 Air-tube pneumatic tyres with steering handlebar', highlight: true },
      { label: 'Cloth System', value: '2 Black & 2 White UV-stabilized canvas cloths per screen' },
      { label: 'Total Clothed Screens', value: '13 Pairs (52 individual screen facings nationwide)' },
      { label: 'Weather Treatment', value: 'Anti-corrosive primer + gloss polyurethane finish' }
    ],
    materials: [
      'Structural Mild Steel (M.S.) Round Pipe (Schedule 40)',
      'Heavy M.S. Structural Angle Iron Base',
      'Heavy-Duty Pneumatic Rubber Air-Tube Wheels',
      'UV-Stabilized Non-Glare Optical Canvas (B&W)'
    ],
    documentImages: [
      {
        title: 'Sight Screen with Black and White Cloth Official Tender Specifications',
        src: ASSETS.tenderSightScreens,
        description: 'Tender specification specifying 13 pairs (52 screens), 25x13 ft size, 4 pneumatic air tyres, and 11 venues.'
      }
    ],
    venues: [
      { sr: 1, region: 'Islamabad', city: 'Islamabad', ground: 'Diamond Cricket Ground', units: 1 },
      { sr: 2, region: 'Islamabad', city: 'Islamabad', ground: 'National Cricket Ground', units: 1 },
      { sr: 3, region: 'Islamabad', city: 'Islamabad', ground: 'F9 Park Cricket Ground', units: 2 },
      { sr: 4, region: 'Islamabad', city: 'Islamabad', ground: 'Bani Gala Cricket Ground', units: 2 },
      { sr: 5, region: 'Islamabad', city: 'Islamabad', ground: 'Shalimar Cricket Ground', units: 1 },
      { sr: 6, region: 'Abbottabad', city: 'Haripur', ground: 'Railway Ground Haripur', units: 1 },
      { sr: 7, region: 'Faisalabad', city: 'Mianwali', ground: 'Mianwali Cricket Stadium', units: 1 },
      { sr: 8, region: 'Abbottabad', city: 'Abbottabad', ground: 'Abbottabad University Cricket Ground', units: 1 },
      { sr: 9, region: 'Peshawar', city: 'Swat', ground: 'Swat Cricket Ground', units: 1 },
      { sr: 10, region: 'Multan', city: 'Sahiwal', ground: 'Quaid e Azam Stadium', units: 1 },
      { sr: 11, region: 'Lahore', city: 'Lahore', ground: 'Aashiana Cricket Ground', units: 1 }
    ],
    visual3dType: 'sightScreen',
    accentColor: '#CEA25A'
  },
  {
    id: 'fielding-nets-100x10',
    code: 'TEN-PCB-NET-100X10',
    title: '100 ft × 10 ft Fielding Protection Nets (5mm Polyamide)',
    shortName: 'Fielding Protection Nets',
    category: 'Stadium Boundary & Player Safety',
    classification: 'High-Impact Ballistic Netting Barriers',
    totalUnits: 56,
    unitLabel: 'Fielding Nets',
    venueCount: 28,
    headlineSpec: '100 ft × 10 ft · 5mm Cord · 3-Way Knitted Polyamide Fiber · All-Weather',
    summary: 'High-tensile ballistic boundary safety netting deployed across all 28 First-Class stadiums nationwide (2 units per ground, 56 total) to protect practice bays, spectators, and broadcast enclosures from 150+ km/h cricket ball impacts.',
    engineeringDetails: [
      'Massive linear coverage: 100 ft (30.48 m) length × 10 ft (3.05 m) height per single net assembly.',
      'Heavy 5mm diameter high-tenacity polyamide (Nylon 6.6) core cord.',
      '3-way knotless knitted construction preventing laddering, mesh deformation, or tensile distortion.',
      'Engineered to absorb and dissipate kinetic energy of hard leather cricket balls without rebound recoil.',
      '100% all-weather resistance: immune to rotting, mildew, chemical fertilizers, and UV photodegradation.',
      'Reinforced 8mm braided border line with integrated brass eyelets and heavy snap-hooks.'
    ],
    specs: [
      { label: 'Overall Dimensions', value: '100 ft × 10 ft (30.48 m × 3.05 m)', highlight: true },
      { label: 'Cord Thickness', value: '5 mm High-Tenacity Cord', highlight: true },
      { label: 'Knitting Architecture', value: '3-Way Knitted Knotless Matrix', highlight: true },
      { label: 'Material Composition', value: '100% Virgin Polyamide (Nylon 6.6) Fiber' },
      { label: 'Impact Absorption', value: 'Engineered for ball speeds > 160 km/h (99 mph)' },
      { label: 'Weather Resistance', value: 'All-weather, hydrophobic, UV and rot proof' },
      { label: 'Total Volume', value: '56 Units deployed across 28 First-Class venues' }
    ],
    materials: [
      'High-Tenacity Virgin Polyamide Fiber (Nylon 6.6)',
      'UV Absorber & Anti-Oxidant Additives',
      '8mm Braided Polypropylene Perimeter Border',
      'Hot-Dip Galvanized Carabiner Hooks'
    ],
    documentImages: [
      {
        title: 'Fielding Protection Nets (100 ft × 10 ft) Specification Table',
        src: ASSETS.tenderFieldingNets,
        description: 'Complete 28-venue schedule allocating 2 units per ground (56 total) with 5mm 3-way polyamide specifications.'
      },
      {
        title: 'Fielding Nets Verification Schedule (Document Scan 2)',
        src: ASSETS.tenderFieldingNetsAlt,
        description: 'Supplementary official tender sheet confirming nationwide venue footprint from Islamabad to Muzaffarabad AJK.'
      }
    ],
    venues: [
      { sr: 1, region: 'Islamabad', city: 'Islamabad', ground: 'Diamond Cricket Ground', units: 2 },
      { sr: 2, region: 'Islamabad', city: 'Islamabad', ground: 'National Cricket Ground', units: 2 },
      { sr: 3, region: 'Islamabad', city: 'Islamabad', ground: 'F9 Park Cricket Ground', units: 2 },
      { sr: 4, region: 'Islamabad', city: 'Islamabad', ground: 'Bani Gala Cricket Ground', units: 2 },
      { sr: 5, region: 'Islamabad', city: 'Islamabad', ground: 'Shalimar Cricket Ground', units: 2 },
      { sr: 6, region: 'Abbottabad', city: 'Haripur', ground: 'Railway Ground Haripur', units: 2 },
      { sr: 7, region: 'Abbottabad', city: 'Swabi', ground: 'Gohati Ground Swabi', units: 2 },
      { sr: 8, region: 'Abbottabad', city: 'Abbottabad', ground: 'Abbottabad University Cricket Ground', units: 2 },
      { sr: 9, region: 'Peshawar', city: 'Charsadda', ground: 'Ashfaq Stadium', units: 2 },
      { sr: 10, region: 'Larkana', city: 'Sukkur', ground: 'Cricket Ground Sukkur', units: 2 },
      { sr: 11, region: 'Sialkot', city: 'Narowal', ground: 'Cricket Stadium Narowal', units: 2 },
      { sr: 12, region: 'Peshawar', city: 'Swat', ground: 'Swat Cricket Ground', units: 2 },
      { sr: 13, region: 'Faisalabad', city: 'Mianwali', ground: 'Mianwali Cricket Stadium', units: 2 },
      { sr: 14, region: 'Faisalabad', city: 'Sargodha', ground: 'Sports Stadium Sargodha', units: 2 },
      { sr: 15, region: 'Sialkot', city: 'Gujranwala', ground: 'Jinnah Stadium Gujranwala', units: 2 },
      { sr: 16, region: 'Sialkot', city: 'Sheikhupura', ground: 'Sheikhupura Cricket Stadium', units: 2 },
      { sr: 17, region: 'Multan', city: 'Sahiwal', ground: 'Quaid e Azam Stadium', units: 2 },
      { sr: 18, region: 'Multan', city: 'Burewala', ground: 'Burewala Cricket Ground', units: 2 },
      { sr: 19, region: 'Multan', city: 'Multan', ground: 'Qasim Bagh Stadium', units: 2 },
      { sr: 20, region: 'Lahore', city: 'Lahore', ground: 'Aashiana Cricket Ground', units: 2 },
      { sr: 21, region: 'Bahawalpur', city: 'Rahim Yar Khan', ground: 'Abbasia Sports Complex', units: 2 },
      { sr: 22, region: 'Bahawalpur', city: 'Bahawalpur', ground: 'Dring Stadium', units: 2 },
      { sr: 23, region: 'Hyderabad', city: 'Hyderabad', ground: 'Niaz Stadium', units: 2 },
      { sr: 24, region: 'Quetta', city: 'Quetta', ground: 'PDMA Cricket Ground', units: 2 },
      { sr: 25, region: 'AJK', city: 'Muzaffarabad', ground: 'Muzaffarabad Cricket Stadium', units: 2 },
      { sr: 26, region: 'Peshawar', city: 'Peshawar', ground: 'Mir Wais Cricket Ground', units: 2 },
      { sr: 27, region: 'Faisalabad', city: 'Bakhar', ground: 'Cricket Stadium Bakhar', units: 2 },
      { sr: 28, region: 'Lahore', city: 'Lahore', ground: 'LCCA Cricket Ground', units: 2 }
    ],
    visual3dType: 'fieldingNets',
    accentColor: '#CEA25A'
  }
];

export const TENDER_STATISTICS = {
  totalDeliveredUnits: 254, // 8 rollers + 12 mowers + 22 PE covers + 104 canvas covers + 52 sight screens + 56 fielding nets
  nationwideVenuesCount: 28,
  provincesAndTerritories: 6, // Punjab, Sindh, Khyber Pakhtunkhwa, Balochistan, Islamabad Capital Territory, Azad Jammu & Kashmir
  firstClassCoverage: '100% First-Class Venues in Pakistan'
};
