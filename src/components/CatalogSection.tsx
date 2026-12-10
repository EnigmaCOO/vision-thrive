import React, { useState } from 'react';
import { ArrowUpRight, Award, ShieldCheck, Check, Clock, Sparkles } from 'lucide-react';
import { ASSETS } from '../assets';
import { QuoteDraft } from '../types';
import { RevealGroup } from '../motion/RevealGroup';

interface CatalogSectionProps {
  onSelectCatalogItemWithDraft: (draft: QuoteDraft) => void;
}

interface AwardEntry {
  id: string;
  name: string;
  type: 'past-commission' | 'orderable-protocol';
  badge: string;
  image: string;
  material: string;
  description: string;
  specDetails: string;
}

const AWARDS_COLLECTION: AwardEntry[] = [
  // Authenticated Past Commissions from Kit
  {
    id: 'pcb-red-ball',
    name: 'Red-Ball Test Cricket Series Trophy',
    type: 'past-commission',
    badge: 'Past Commission Archive',
    image: ASSETS.trophyT029,
    material: 'Sculpted Seam Ball Element & Hand-Beveled Base',
    description: 'Championship trophy engineered for red-ball test series cricket. Designed to provide balance during captain unveilings and stadium ceremonies.',
    specDetails: 'Turnkey Design, Manufacture & Delivery by Vision Thrive'
  },
  {
    id: 'pcb-gold-cup',
    name: 'Gold Championship Chalice Trophy',
    type: 'past-commission',
    badge: 'Past Commission Archive',
    image: ASSETS.trophyT053,
    material: '24k Gold Electroplate & Polished Plinth',
    description: 'Traditional chalice silhouette reimagined with modern aerodynamic curvature and mirror-polished pedestal for international tournament finals.',
    specDetails: 'Custom Cast Metal & Precision Plating Specification'
  },
  {
    id: 'pcb-tri-series',
    name: 'Tri-Series Geometric Trophy Monolith',
    type: 'past-commission',
    badge: 'Past Commission Archive',
    image: ASSETS.trophyT074,
    material: 'Three-Pillar Geometric Symmetry & Optical Crystal',
    description: 'Sculptural monument designed to represent triangular tournament competition between three national squads.',
    specDetails: 'Multi-Pillar Balance with Laser-Engraved Markings'
  },
  {
    id: 'isb-united',
    name: 'Islamabad United Commemorative Award',
    type: 'past-commission',
    badge: 'Islamabad United Dedicated Award',
    image: ASSETS.trophyT094,
    material: 'Franchise Crest Cutout & Hardwood Base',
    description: 'Commemorative team trophy honoring franchise milestone achievement with laser-cut team branding. Kept separate from national board commissions.',
    specDetails: 'Independent Team Milestone Recognition Commission'
  },
  {
    id: 'qualifier-plaque',
    name: 'Circular Qualifier Medallion Shield',
    type: 'past-commission',
    badge: 'Past Commission Archive',
    image: ASSETS.trophyT097,
    material: 'Fluted Radial Medallion & Custom Enameling',
    description: 'High-tactile hand-finished medallion award with concentric fluting and relief embossing for qualifier recognition ceremonies.',
    specDetails: 'Relief Embossing & Multi-Stage Hand Buffing'
  },

  // Orderable Prototype Protocols
  {
    id: 'prototype-crystal',
    name: 'K9 Optical Crystal Monolith Award',
    type: 'orderable-protocol',
    badge: 'Orderable Prototype Protocol',
    image: ASSETS.projectAwards,
    material: 'K9 Optical Crystal & Anodized Billet Aluminum',
    description: 'Custom corporate award specimen for enterprise summits and executive achievement. 1:1 physical master sample provided for tactile sign-off.',
    specDetails: 'Custom Sizing, 3D Sub-Surface Laser & Debossed Gift Box'
  },
  {
    id: 'prototype-executive-set',
    name: 'C-Suite Executive Onboarding Suite',
    type: 'orderable-protocol',
    badge: 'Orderable Prototype Protocol',
    image: ASSETS.catalogExecutiveSet,
    material: 'Debossed Leather, Solid Brass & Wireless Charging',
    description: 'Curated physical welcome kit for executive onboardings and boardroom relations. Packaged in rigid custom debossed gift presentation box.',
    specDetails: 'Turnkey Sourcing, Branded Packaging & Global Dispatch'
  },
  {
    id: 'prototype-eco-kit',
    name: 'Verdant Eco-Sustainable Welcome Kit',
    type: 'orderable-protocol',
    badge: 'Orderable Prototype Protocol',
    image: ASSETS.catalogSustainableKit,
    material: 'FSC-Certified Bamboo, Recycled Glass & Seed Paper',
    description: 'Environmentally accountable corporate gift set featuring bamboo stationery, thermal insulated bottle, and plantable seeded note cards.',
    specDetails: 'Sustainable Materials Sourcing & Carbon-Offset Logistics'
  }
];

export const CatalogSection: React.FC<CatalogSectionProps> = ({ onSelectCatalogItemWithDraft }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'past-commission' | 'orderable-protocol'>('all');

  const filteredItems = activeFilter === 'all'
    ? AWARDS_COLLECTION
    : AWARDS_COLLECTION.filter((item) => item.type === activeFilter);

  const handleEnquire = (item: AwardEntry) => {
    onSelectCatalogItemWithDraft({
      productId: item.id,
      serviceId: 'gifts-awards-trophies',
      serviceName: 'Corporate Gifts, Awards & Trophies',
      serviceFamily: 'creative-production',
      projectReference: `${item.name} (${item.badge})`
    });
  };

  return (
    <section id="catalog" className="py-24 sm:py-32 bg-[var(--paper)] border-t border-[var(--line)] relative">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--line)]">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[var(--gold-deep)]">
              04 · Curated Photographic Collection
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[var(--ink)] uppercase">
              Bespoke Awards & Physical Monoliths
            </h2>
            <p className="text-base text-[var(--body)]">
              Authentic photographic specimens from past commissioned cricket tournaments and orderable bespoke prototyping protocols. We never invent stock counts or materials from appearance.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Awards Categories">
            {[
              { id: 'all', label: 'All Awards (8)' },
              { id: 'past-commission', label: 'Past Commission Archive (5)' },
              { id: 'orderable-protocol', label: 'Orderable Protocols (3)' }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id as any)}
                role="tab"
                aria-selected={activeFilter === f.id}
                className={`px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--gold)] ${
                  activeFilter === f.id
                    ? 'bg-[var(--gold)] text-[var(--on-gold)] font-bold shadow-sm'
                    : 'bg-[var(--bone)] text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--bone)] border border-[var(--line)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Collection Grid */}
        <RevealGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-[var(--bone)]/80 border border-[var(--line)] flex flex-col justify-between group hover:border-[var(--gold)]/60 hover:shadow-xl hover:shadow-black/25 transition-all duration-300"
            >
              <div>
                {/* Image Frame */}
                <div className="relative aspect-[4/3] bg-[var(--ink)] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bone)]/90 via-transparent to-transparent" />
                  
                  {/* Category Pill Tag */}
                  <div className={`absolute top-3 left-3 px-2.5 py-1 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider border ${
                    item.type === 'past-commission'
                      ? 'bg-[var(--bone)]/90 text-[var(--gold-deep)] border-[var(--line-strong)]'
                      : 'bg-[var(--paper)]/90 text-[var(--ink)] border-[var(--line-strong)]'
                  }`}>
                    {item.badge}
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-bold text-[var(--ink)] group-hover:text-[var(--gold-deep)] transition-colors leading-snug">
                    {item.name}
                  </h3>
                  
                  <div className="text-xs text-[var(--gold-deep)] font-mono">
                    {item.material}
                  </div>
                  
                  <p className="text-xs text-[var(--muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Bottom Card Strip */}
              <div className="p-6 pt-0 space-y-3">
                <div className="text-[11px] text-[var(--muted)] font-mono pt-3 border-t border-[var(--line)]">
                  <span className="text-[var(--ink)] font-semibold">Standard:</span> {item.specDetails}
                </div>

                <button
                  type="button"
                  onClick={() => handleEnquire(item)}
                  className="w-full py-2.5 bg-[var(--bone)] hover:bg-[var(--gold)] text-[var(--ink)] hover:text-[var(--on-gold)] text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--gold)] active:scale-95"
                >
                  <span>Inquire on this Award</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </RevealGroup>

        {/* Master Sampling Protocol Notice */}
        <div className="p-6 sm:p-8 bg-[var(--bone)]/90 border border-[var(--line)] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[var(--gold)]/15 border border-[var(--gold)]/30 flex items-center justify-center text-[var(--gold-deep)] shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-base font-bold text-[var(--ink)]">Physical Master Sampling Protocol</div>
              <div className="text-xs sm:text-sm text-[var(--muted)] mt-1">
                For custom trophy orders and executive gifting runs exceeding 25 units, Vision Thrive crafts and couriers an exact 1:1 physical pre-production prototype for tactile sign-off before full-scale manufacturing.
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectCatalogItemWithDraft({
              serviceId: 'gifts-awards-trophies',
              serviceName: 'Corporate Gifts, Awards & Trophies',
              serviceFamily: 'creative-production',
              projectReference: 'Bespoke Physical 1:1 Master Prototype'
            })}
            className="px-6 py-3.5 bg-[var(--gold)] text-[var(--on-gold)] text-xs font-bold uppercase tracking-wider hover:bg-[var(--gold-hover)] transition-colors shrink-0 whitespace-nowrap cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--gold)] active:scale-95"
          >
            Request Prototype Review
          </button>
        </div>

      </div>
    </section>
  );
};
