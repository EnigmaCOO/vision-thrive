import React, { useState, useRef, useId } from 'react';
import { 
  Building2, 
  CheckCircle2, 
  Layers, 
  MapPin, 
  ShieldCheck, 
  FileSearch, 
  ChevronRight, 
  ExternalLink, 
  Sparkles, 
  Rotate3d, 
  Maximize2, 
  X, 
  ArrowUpRight,
  Search,
  Check,
  Compass
} from 'lucide-react';
import { GOVERNMENT_TENDERS, GovernmentTender, TENDER_STATISTICS } from '../data/tendersData';
import { QuoteDraft } from '../types';
import { RevealGroup } from '../motion/RevealGroup';

interface GovernmentTenders3DSectionProps {
  onOpenQuoteWithDraft: (draft: QuoteDraft) => void;
}

export const GovernmentTenders3DSection: React.FC<GovernmentTenders3DSectionProps> = ({
  onOpenQuoteWithDraft
}) => {
  const [activeTenderId, setActiveTenderId] = useState<string>(GOVERNMENT_TENDERS[0].id);
  const [activeTab, setActiveTab] = useState<'specs' | 'venues'>('specs');
  const [venueFilter, setVenueFilter] = useState<string>('all');
  const [venueSearch, setVenueSearch] = useState<string>('');
  const [inspectModalImage, setInspectModalImage] = useState<{
    title: string;
    src: string;
    description: string;
  } | null>(null);

  // 3D Card mouse-tracking physics
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState<number>(0);
  const [rotateY, setRotateY] = useState<number>(0);
  const [glarePosition, setGlarePosition] = useState<{ x: number; y: number; opacity: number }>({
    x: 50,
    y: 50,
    opacity: 0
  });

  const activeTender = GOVERNMENT_TENDERS.find(t => t.id === activeTenderId) || GOVERNMENT_TENDERS[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation (-12deg to +12deg)
    const rY = ((x - centerX) / centerX) * 8;
    const rX = -((y - centerY) / centerY) * 8;

    setRotateX(rX);
    setRotateY(rY);
    setGlarePosition({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.25
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlarePosition(prev => ({ ...prev, opacity: 0 }));
  };

  // Unique regions for filter
  const regions = ['all', ...Array.from(new Set(activeTender.venues.map(v => v.region)))];

  const filteredVenues = activeTender.venues.filter(v => {
    const matchesRegion = venueFilter === 'all' || v.region.toLowerCase() === venueFilter.toLowerCase();
    const matchesSearch = 
      v.ground.toLowerCase().includes(venueSearch.toLowerCase()) ||
      v.city.toLowerCase().includes(venueSearch.toLowerCase()) ||
      v.region.toLowerCase().includes(venueSearch.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  const handleProcurementClick = () => {
    onOpenQuoteWithDraft({
      serviceId: activeTender.id,
      serviceName: activeTender.title,
      serviceFamily: 'technical-procurement',
      projectReference: `Tender Ref: ${activeTender.code} · ${activeTender.totalUnits} ${activeTender.unitLabel} (${activeTender.venueCount} First-Class Venues)`
    });
  };

  return (
    <section 
      id="tenders" 
      className="relative py-28 sm:py-36 bg-[var(--bone)] text-[var(--ink)] overflow-hidden border-t border-[var(--line)]"
      aria-label="Government Tenders and National Sports Infrastructure"
    >
      {/* Cinematic Ambient Glow & Stadium Atmosphere Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[var(--gold)]/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-[var(--paper)]/80 rounded-full blur-[160px]" />
        {/* Subtle engineering isometric grid lines */}
        <div 
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `linear-gradient(to right, #CEA25A 1px, transparent 1px), linear-gradient(to bottom, #CEA25A 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        
        {/* Header Block: Proof-Led Editorial Anchor */}
        <div className="max-w-3xl mb-14 sm:mb-20">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[var(--gold-deep)] mb-3">
            <Building2 className="w-3.5 h-3.5 text-[var(--gold-deep)]" />
            <span>06 · Government Infrastructure & First-Class Procurement</span>
            <span aria-hidden="true">·</span>
            <span>Audited & Delivered</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[var(--ink)] leading-tight">
            National Stadiums. <br />
            <span className="text-[var(--gold-deep)]">First-Class Technical Tenders.</span>
          </h2>

          <p className="mt-5 text-base sm:text-lg text-[var(--muted)] leading-relaxed">
            Vision Thrive manufactures and delivers certified turf machinery, ballistic boundary infrastructure, 
            and heavy-duty pitch protection systems deployed across <strong className="text-[var(--ink)] font-semibold">28 First-Class cricket stadiums</strong> nationwide. 
            All units engineered to official specifications and verified in active first-class competition.
          </p>

          {/* Metric Bar (No pills, clean unboxed typographic proof) */}
          <div className="mt-8 pt-6 border-t border-[var(--line)] grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <div className="text-2xl sm:text-3xl font-black font-mono tabular-nums text-[var(--gold-deep)]">
                {TENDER_STATISTICS.totalDeliveredUnits}+
              </div>
              <div className="text-xs text-[var(--muted)] mt-0.5 uppercase tracking-wide">
                Total Manufactured Units
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black font-mono tabular-nums text-[var(--ink)]">
                {TENDER_STATISTICS.nationwideVenuesCount}
              </div>
              <div className="text-xs text-[var(--muted)] mt-0.5 uppercase tracking-wide">
                First-Class Venues
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black font-mono tabular-nums text-[var(--ink)]">
                6 Tenders
              </div>
              <div className="text-xs text-[var(--muted)] mt-0.5 uppercase tracking-wide">
                Completed Government Contracts
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black font-mono tabular-nums text-[var(--gold-deep)]">
                100%
              </div>
              <div className="text-xs text-[var(--muted)] mt-0.5 uppercase tracking-wide">
                Federal Specification Match
              </div>
            </div>
          </div>
        </div>

        {/* 6 Tenders Cinematic Selector Navigation */}
        <div className="mb-10 overflow-x-auto pb-3 scrollbar-none">
          <div className="flex items-center gap-2 min-w-max p-1.5 bg-[var(--paper)]/80 border border-[var(--line)] backdrop-blur-md">
            {GOVERNMENT_TENDERS.map((tender, index) => {
              const isActive = tender.id === activeTenderId;
              return (
                <button
                  key={tender.id}
                  type="button"
                  onClick={() => {
                    setActiveTenderId(tender.id);
                    setActiveTab('specs');
                    setVenueFilter('all');
                    setVenueSearch('');
                  }}
                  className={`px-4 py-3 text-left transition-all duration-200 cursor-pointer flex flex-col gap-0.5 ${
                    isActive 
                      ? 'bg-[var(--gold)] text-[var(--on-gold)] font-bold shadow-md' 
                      : 'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--bone)]'
                  }`}
                >
                  <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider opacity-80">
                    <span>{tender.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{tender.totalUnits} Units</span>
                  </div>
                  <div className="text-xs sm:text-sm font-semibold whitespace-nowrap">
                    {tender.shortName}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Cinematic Interactive Stage */}
        <RevealGroup className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left / Center Column: 3D Holographic Perspective Card with Depth Tilt */}
          <div className="lg:col-span-7">
            <div 
              style={{ perspective: 1200 }}
              className="relative w-full"
            >
              <div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.15s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
                className="on-ink relative bg-gradient-to-br from-[#15181A] via-[#0E1113] to-[#060708] border border-[var(--line-strong)] p-6 sm:p-8 shadow-2xl shadow-black/40 rounded-none overflow-hidden select-none"
              >
                {/* Dynamic Specular Glare Layer */}
                <div 
                  className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
                  style={{
                    opacity: glarePosition.opacity,
                    background: `radial-gradient(circle 420px at ${glarePosition.x}% ${glarePosition.y}%, rgba(206, 162, 90, 0.26), transparent 70%)`
                  }}
                />

                {/* Floating Depth Layer 1: Code & Certification Tag */}
                <div 
                  style={{ transform: 'translateZ(25px)' }}
                  className="flex items-center justify-between pb-4 border-b border-[var(--line)]"
                >
                  <div className="flex items-center gap-2 text-xs font-mono text-[var(--gold-deep)]">
                    <ShieldCheck className="w-4 h-4 text-[var(--gold-deep)]" />
                    <span className="font-bold tracking-wider">{activeTender.code}</span>
                    <span className="text-[var(--ink)]/40">/</span>
                    <span className="text-[var(--muted)]">{activeTender.classification}</span>
                  </div>
                  <div className="text-[11px] font-mono text-[var(--muted)] bg-[var(--bone)] px-2.5 py-1 border border-[var(--line)]">
                    {activeTender.venueCount} First-Class Venues
                  </div>
                </div>

                {/* Floating Depth Layer 2: 3D Animated Wireframe Model */}
                <div 
                  style={{ transform: 'translateZ(45px)' }}
                  className="relative my-6 py-6 sm:py-8 flex items-center justify-center min-h-[260px] sm:min-h-[300px] bg-black/30 border border-[var(--line)] overflow-hidden"
                >
                  {/* Subtle 3D Depth Grid Floor */}
                  <div 
                    className="absolute inset-0 opacity-20 pointer-events-none"
                    style={{
                      backgroundImage: 'radial-gradient(circle, #CEA25A 1px, transparent 1px)',
                      backgroundSize: '24px 24px'
                    }}
                  />

                  {/* Render Visual 3D Blueprint based on tender type */}
                  <Tender3DVisualizer type={activeTender.visual3dType} accentColor={activeTender.accentColor} />

                  {/* 3D Depth Badges */}
                  <div 
                    style={{ transform: 'translateZ(60px)' }}
                    className="absolute top-4 left-4 bg-[var(--bone)]/90 border border-[var(--gold)]/40 px-3 py-1.5 backdrop-blur-md shadow-lg"
                  >
                    <div className="text-[10px] font-mono uppercase tracking-widest text-[var(--gold-deep)]">
                      Delivered Capacity
                    </div>
                    <div className="text-sm font-black font-mono text-[var(--ink)] tabular-nums">
                      {activeTender.totalUnits} {activeTender.unitLabel}
                    </div>
                  </div>

                  <div 
                    style={{ transform: 'translateZ(60px)' }}
                    className="absolute bottom-4 right-4 bg-[var(--bone)]/90 border border-[var(--line-strong)] px-3 py-1.5 backdrop-blur-md shadow-lg flex items-center gap-2"
                  >
                    <Rotate3d className="w-3.5 h-3.5 text-[var(--gold-deep)] animate-pulse" />
                    <span className="text-[11px] font-mono text-[var(--body)]">
                      Interactive 3D Stage · Tilt to Inspect
                    </span>
                  </div>
                </div>

                {/* Floating Depth Layer 3: Title & Engineering Summary */}
                <div style={{ transform: 'translateZ(30px)' }}>
                  <h3 className="text-xl sm:text-2xl font-black text-[var(--ink)] tracking-tight">
                    {activeTender.title}
                  </h3>
                  <div className="mt-1 text-xs font-mono text-[var(--gold-deep)] tracking-wide">
                    {activeTender.headlineSpec}
                  </div>
                  <p className="mt-3 text-sm text-[var(--muted)] leading-relaxed">
                    {activeTender.summary}
                  </p>
                </div>

                {/* Floating Depth Layer 4: Engineering Bullet Highlights */}
                <div 
                  style={{ transform: 'translateZ(20px)' }}
                  className="mt-6 pt-5 border-t border-[var(--line)] space-y-2"
                >
                  <div className="text-xs font-mono uppercase tracking-wider text-[var(--muted)] mb-2">
                    Key Engineering Specifications:
                  </div>
                  {activeTender.engineeringDetails.slice(0, 3).map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--muted)]">
                      <Check className="w-4 h-4 text-[var(--gold-deep)] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>

                {/* Floating Depth Layer 5: Material Composition */}
                <div 
                  style={{ transform: 'translateZ(20px)' }}
                  className="mt-6 pt-4 border-t border-[var(--line)] flex flex-wrap items-center gap-2"
                >
                  <span className="text-[11px] font-mono text-[var(--muted)] uppercase tracking-wider">
                    Materials:
                  </span>
                  {activeTender.materials.map((mat, i) => (
                    <span 
                      key={i}
                      className="text-xs font-mono text-[var(--body)] bg-[var(--bone)] border border-[var(--line)] px-2.5 py-1"
                    >
                      {mat}
                    </span>
                  ))}
                </div>

                {/* Action Strip: Inspect Tender Document + Request Technical Spec */}
                <div 
                  style={{ transform: 'translateZ(35px)' }}
                  className="mt-8 pt-6 border-t border-[var(--line-strong)] flex flex-wrap items-center justify-between gap-4"
                >
                  {/* Inspect Official Document Trigger */}
                  {activeTender.documentImages.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setInspectModalImage(activeTender.documentImages[0])}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold font-mono uppercase tracking-wider text-[var(--gold-deep)] bg-[var(--bone)] hover:bg-black/40 border border-[var(--gold)]/40 transition-colors cursor-pointer"
                    >
                      <FileSearch className="w-4 h-4" />
                      <span>Inspect Official Tender Document ({activeTender.documentImages.length})</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleProcurementClick}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--on-gold)] bg-[var(--gold)] hover:bg-[var(--gold-hover)] transition-colors cursor-pointer shadow-md shadow-[var(--gold)]/20 font-sans"
                  >
                    <span>Procure / Submit Tender RFP</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Tabs for Detailed Specs & Nationwide Ground Allocations */}
          <div className="lg:col-span-5 bg-[var(--paper)]/90 border border-[var(--line-strong)] p-6 sm:p-7 shadow-xl">
            {/* View Switcher Tabs */}
            <div className="flex items-center justify-between border-b border-[var(--line-strong)] pb-4 mb-6">
              <div className="flex items-center gap-1 bg-[var(--bone)] p-1 border border-[var(--line)]">
                <button
                  type="button"
                  onClick={() => setActiveTab('specs')}
                  className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                    activeTab === 'specs'
                      ? 'bg-[var(--gold)] text-[var(--on-gold)]'
                      : 'text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  Full Technical Specs
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('venues')}
                  className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                    activeTab === 'venues'
                      ? 'bg-[var(--gold)] text-[var(--on-gold)]'
                      : 'text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  Venues ({activeTender.venues.length})
                </button>
              </div>

              <div className="text-[11px] font-mono text-[var(--gold-deep)]">
                {activeTender.code}
              </div>
            </div>

            {/* TAB 1: Detailed Specifications Table */}
            {activeTab === 'specs' && (
              <div className="space-y-4">
                <div className="text-xs font-mono text-[var(--muted)] uppercase tracking-wider">
                  Official Technical Data Sheet
                </div>
                <div className="divide-y divide-white/10 border border-[var(--line)] bg-black/20">
                  {activeTender.specs.map((spec, i) => (
                    <div 
                      key={i} 
                      className={`p-3 text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 ${
                        spec.highlight ? 'bg-[var(--gold)]/10' : ''
                      }`}
                    >
                      <span className="font-mono text-[var(--muted)] text-xs">
                        {spec.label}
                      </span>
                      <span className={`font-semibold ${spec.highlight ? 'text-[var(--gold-deep)]' : 'text-[var(--ink)]'}`}>
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Additional Engineering Context */}
                <div className="mt-6 p-4 bg-[var(--bone)] border border-[var(--line)] text-xs space-y-2">
                  <div className="font-bold text-[var(--ink)] uppercase tracking-wider font-mono">
                    Tender Compliance & Verification
                  </div>
                  <p className="text-[var(--muted)] leading-relaxed">
                    Fabricated according to PCB standard tournament requirements. Designed for continuous all-season 
                    operation across severe climatic zones (subzero northern winters to +50°C southern summers).
                  </p>
                </div>

                {/* Document Preview Thumbnails */}
                {activeTender.documentImages.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-[var(--line)]">
                    <div className="text-xs font-mono uppercase tracking-wider text-[var(--muted)] mb-3">
                      Original Attached Tender Scans:
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {activeTender.documentImages.map((doc, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setInspectModalImage(doc)}
                          className="group relative border border-[var(--line-strong)] bg-black/40 p-2 text-left hover:border-[var(--gold)] transition-colors cursor-pointer"
                        >
                          <div className="h-24 w-full bg-[#15181A] overflow-hidden relative mb-2">
                            <img 
                              src={doc.src} 
                              alt={doc.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                            />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors flex items-center justify-center">
                              <Maximize2 className="w-4 h-4 text-[var(--ink)] opacity-80 group-hover:opacity-100" />
                            </div>
                          </div>
                          <div className="text-[11px] font-semibold text-[var(--body)] line-clamp-1 group-hover:text-[var(--gold-deep)]">
                            {doc.title}
                          </div>
                          <div className="text-[10px] font-mono text-[var(--muted)]">
                            Click to Expand & Verify
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: Nationwide Venue Allocation Table */}
            {activeTab === 'venues' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
                  <div className="text-xs font-mono text-[var(--muted)] uppercase tracking-wider">
                    {activeTender.venueCount} Stadium Distribution List
                  </div>
                  <div className="text-xs font-mono text-[var(--gold-deep)] tabular-nums">
                    Total: {activeTender.totalUnits} {activeTender.unitLabel}
                  </div>
                </div>

                {/* Region Filter & Search */}
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <Search className="w-3.5 h-3.5 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={venueSearch}
                      onChange={(e) => setVenueSearch(e.target.value)}
                      placeholder="Search stadium or city..."
                      className="w-full bg-[var(--bone)] border border-[var(--line-strong)] pl-8 pr-3 py-1.5 text-xs text-[var(--ink)] placeholder-slate-400 focus:outline-none focus:border-[var(--gold)]"
                    />
                  </div>
                  <select
                    value={venueFilter}
                    onChange={(e) => setVenueFilter(e.target.value)}
                    className="bg-[var(--bone)] border border-[var(--line-strong)] px-3 py-1.5 text-xs text-[var(--body)] focus:outline-none focus:border-[var(--gold)] capitalize"
                  >
                    {regions.map(r => (
                      <option key={r} value={r}>
                        {r === 'all' ? 'All Regions' : r}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Venues Scroll List */}
                <div className="max-h-[380px] overflow-y-auto border border-[var(--line)] bg-black/20 divide-y divide-white/10 scrollbar-thin">
                  {filteredVenues.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[var(--muted)]">
                      No stadiums found matching your filter criteria.
                    </div>
                  ) : (
                    filteredVenues.map((v) => (
                      <div key={v.sr} className="p-3 text-xs flex items-center justify-between hover:bg-[var(--bone)] transition-colors">
                        <div className="flex items-start gap-2.5">
                          <span className="font-mono text-[var(--muted)] text-[10px] w-5 pt-0.5">
                            {String(v.sr).padStart(2, '0')}
                          </span>
                          <div>
                            <div className="font-semibold text-[var(--ink)]">
                              {v.ground}
                            </div>
                            <div className="text-[11px] text-[var(--muted)] flex items-center gap-1.5 mt-0.5">
                              <MapPin className="w-3 h-3 text-[var(--gold-deep)]" />
                              <span>{v.city}</span>
                              <span aria-hidden="true">·</span>
                              <span className="text-[var(--muted)]">{v.region}</span>
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="font-mono font-bold text-[var(--gold-deep)] bg-[var(--gold)]/10 border border-[var(--gold)]/30 px-2 py-0.5 text-xs">
                            {v.units} {v.units === 1 ? 'Unit' : 'Units'}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="pt-2 text-[11px] font-mono text-[var(--muted)] flex items-center justify-between">
                  <span>Filtered Stadiums: {filteredVenues.length} of {activeTender.venues.length}</span>
                  <button 
                    type="button" 
                    onClick={() => { setVenueFilter('all'); setVenueSearch(''); }}
                    className="text-[var(--gold-deep)] hover:underline cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            )}
          </div>
        </RevealGroup>
      </div>

      {/* High-Resolution Document Inspection Modal */}
      {inspectModalImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-4xl bg-[var(--bone)] border border-[var(--line-strong)] shadow-2xl flex flex-col max-h-[92vh] overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-[var(--line)] flex items-center justify-between bg-[var(--paper)]">
              <div className="flex items-center gap-3">
                <FileSearch className="w-5 h-5 text-[var(--gold-deep)]" />
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-[var(--ink)]">
                    {inspectModalImage.title}
                  </h4>
                  <p className="text-xs text-[var(--muted)]">
                    Official Government Specification Document Scan
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setInspectModalImage(null)}
                className="p-1.5 text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--bone)] transition-colors cursor-pointer"
                aria-label="Close document inspection modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: High Res Document Preview */}
            <div className="p-4 sm:p-6 flex-1 overflow-auto bg-black/60 flex flex-col items-center justify-center min-h-[300px]">
              <img 
                src={inspectModalImage.src} 
                alt={inspectModalImage.title}
                referrerPolicy="no-referrer"
                className="max-h-[65vh] w-auto object-contain border border-[var(--line)] shadow-2xl"
              />
              <p className="mt-4 text-xs font-mono text-[var(--muted)] text-center max-w-2xl bg-[var(--bone)]/80 p-3 border border-[var(--line)]">
                {inspectModalImage.description}
              </p>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 border-t border-[var(--line)] bg-[var(--paper)] flex items-center justify-between">
              <span className="text-xs font-mono text-[var(--gold-deep)]">
                Vision Thrive Engineering & Procurement Archives
              </span>
              <button
                type="button"
                onClick={() => setInspectModalImage(null)}
                className="px-4 py-1.5 text-xs font-semibold bg-[var(--bone)] hover:bg-[var(--line-strong)] text-[var(--ink)] cursor-pointer"
              >
                Close Inspection
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

// Sub-component: 3D Animated Blueprint Hologram Visualizer
interface Tender3DVisualizerProps {
  type: GovernmentTender['visual3dType'];
  accentColor: string;
}

const Tender3DVisualizer: React.FC<Tender3DVisualizerProps> = ({ type, accentColor }) => {
  const compId = useId();

  if (type === 'roller') {
    // 2000 KG Pitch Roller 3D Schematic
    return (
      <div className="relative w-72 h-56 flex items-center justify-center">
        <svg 
          viewBox="0 0 320 240" 
          className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={`rollerGrad-${compId}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#CEA25A" stopOpacity="0.9" />
              <stop offset="40%" stopColor="#15181A" />
              <stop offset="70%" stopColor="#0A0C0C" />
              <stop offset="100%" stopColor="#CEA25A" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id={`handleGrad-${compId}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#CEA25A" />
              <stop offset="100%" stopColor="#E8CFA0" />
            </linearGradient>
          </defs>

          {/* Perspective Shadow */}
          <ellipse cx="160" cy="205" rx="100" ry="18" fill="rgba(0,0,0,0.5)" filter="blur(6px)" />

          {/* Roller Drum Back Face */}
          <ellipse cx="80" cy="150" rx="30" ry="45" fill="#0A0C0C" stroke="#CEA25A" strokeWidth="2.5" />

          {/* Drum Cylinder Body */}
          <path 
            d="M 80 105 L 230 105 A 30 45 0 0 1 230 195 L 80 195 A 30 45 0 0 1 80 105 Z" 
            fill={`url(#rollerGrad-${compId})`}
            stroke="#CEA25A" 
            strokeWidth="2" 
          />

          {/* Calibrated Machined Lines across Roller Surface */}
          <line x1="120" y1="105" x2="120" y2="195" stroke="#CEA25A" strokeOpacity="0.3" strokeDasharray="3 3" />
          <line x1="160" y1="105" x2="160" y2="195" stroke="#CEA25A" strokeOpacity="0.5" />
          <line x1="200" y1="105" x2="200" y2="195" stroke="#CEA25A" strokeOpacity="0.3" strokeDasharray="3 3" />

          {/* Front Drum Face with 12" Reinforcement Center Plate */}
          <ellipse cx="230" cy="150" rx="30" ry="45" fill="#15181A" stroke="#CEA25A" strokeWidth="3" />
          <circle cx="230" cy="150" r="14" fill="#0A0C0C" stroke="#CEA25A" strokeWidth="2" />
          <circle cx="230" cy="150" r="6" fill="#CEA25A" />

          {/* 80mm Solid Shaft Protrusion */}
          <line x1="230" y1="150" x2="260" y2="150" stroke="#CEA25A" strokeWidth="6" strokeLinecap="round" />

          {/* Universal Self-Aligning Bearing Housing */}
          <rect x="250" y="142" width="16" height="16" rx="2" fill="#CEA25A" stroke="#15181A" strokeWidth="1.5" />

          {/* Double-Action 10-Foot T-Handle Structure */}
          <path 
            d="M 230 150 L 160 50 L 160 20" 
            stroke={`url(#handleGrad-${compId})`}
            strokeWidth="4.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          <path 
            d="M 80 150 L 160 50" 
            stroke="#CEA25A" 
            strokeWidth="3.5" 
            strokeOpacity="0.7" 
            strokeLinecap="round" 
          />
          {/* T-Handle Crossbar */}
          <line x1="120" y1="20" x2="200" y2="20" stroke="#CEA25A" strokeWidth="5.5" strokeLinecap="round" />

          {/* Dimension Callout Overlay */}
          <text x="160" y="228" fill="#CEA25A" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
            DIA: 36" (914mm) · 2000 KG TONNAGE
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'mower') {
    // 24" Electric Pitch Mower 3D Schematic
    return (
      <div className="relative w-72 h-56 flex items-center justify-center">
        <svg 
          viewBox="0 0 320 240" 
          className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Base Shadow */}
          <ellipse cx="160" cy="205" rx="110" ry="16" fill="rgba(0,0,0,0.5)" filter="blur(6px)" />

          {/* 4mm Sheet Steel Chassis Body */}
          <path 
            d="M 60 160 L 220 160 L 240 185 L 50 185 Z" 
            fill="#15181A" 
            stroke="#CEA25A" 
            strokeWidth="2.5" 
          />

          {/* 2 HP Electric Motor Housing */}
          <rect x="90" y="110" width="70" height="50" rx="6" fill="#0A0C0C" stroke="#CEA25A" strokeWidth="2.5" />
          <line x1="98" y1="120" x2="152" y2="120" stroke="#CEA25A" strokeWidth="2" strokeOpacity="0.6" />
          <line x1="98" y1="130" x2="152" y2="130" stroke="#CEA25A" strokeWidth="2" strokeOpacity="0.6" />
          <line x1="98" y1="140" x2="152" y2="140" stroke="#CEA25A" strokeWidth="2" strokeOpacity="0.6" />

          {/* 6-Blade Cutter Reel Cylinder (Rotating Wireframe) */}
          <circle cx="210" cy="175" r="24" fill="#15181A" stroke="#CEA25A" strokeWidth="2.5" />
          <path d="M 195 160 Q 210 175 225 190" stroke="#CEA25A" strokeWidth="2" />
          <path d="M 225 160 Q 210 175 195 190" stroke="#CEA25A" strokeWidth="2" />
          <path d="M 186 175 Q 210 175 234 175" stroke="#CEA25A" strokeWidth="2" />
          <circle cx="210" cy="175" r="6" fill="#CEA25A" />

          {/* Dual 9" Rear Aluminium Rollers */}
          <circle cx="70" cy="175" r="18" fill="#2A2E31" stroke="#CEA25A" strokeWidth="2.5" />
          <circle cx="70" cy="175" r="6" fill="#CEA25A" />

          {/* Adjustable Operator Handle System */}
          <path 
            d="M 75 160 L 130 60 L 150 40" 
            stroke="#CEA25A" 
            strokeWidth="4" 
            strokeLinecap="round" 
          />
          <line x1="140" y1="35" x2="170" y2="45" stroke="#CEA25A" strokeWidth="5" strokeLinecap="round" />

          {/* Grass Catcher Collector Box (Wireframe) */}
          <path 
            d="M 215 155 L 270 145 L 285 185 L 230 185 Z" 
            fill="#0A0C0C" 
            stroke="#CEA25A" 
            strokeWidth="1.5" 
            strokeDasharray="4 2" 
          />

          <text x="160" y="228" fill="#CEA25A" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
            24" REEL CUTTER · 2 HP MOTOR · 6 SPIRAL BLADES
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'peCover') {
    // 100 ft × 120 ft PE Mega Cover Perspective Mesh
    return (
      <div className="relative w-72 h-56 flex items-center justify-center">
        <svg 
          viewBox="0 0 320 240" 
          className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={`peGrad-${compId}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#CEA25A" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#15181A" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#8A6726" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {/* Perspective Mega Sheet */}
          <path 
            d="M 60 70 L 260 50 L 290 175 L 30 185 Z" 
            fill={`url(#peGrad-${compId})`}
            stroke="#CEA25A" 
            strokeWidth="2.5" 
          />

          {/* Heat-Welded Longitudinal Seams */}
          <line x1="110" y1="65" x2="95" y2="182" stroke="#CEA25A" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="160" y1="60" x2="160" y2="180" stroke="#CEA25A" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="210" y1="55" x2="225" y2="178" stroke="#CEA25A" strokeWidth="1.5" strokeDasharray="4 4" />

          {/* Transverse Cross Lines */}
          <line x1="45" y1="128" x2="275" y2="112" stroke="#CEA25A" strokeWidth="1.5" strokeDasharray="4 4" />

          {/* Perimeter Reinforced Eyelets */}
          {[
            [60, 70], [110, 65], [160, 60], [210, 55], [260, 50],
            [290, 175], [225, 178], [160, 180], [95, 182], [30, 185],
            [45, 128], [275, 112]
          ].map(([x, y], idx) => (
            <circle key={idx} cx={x} cy={y} r="3.5" fill="#CEA25A" stroke="#15181A" strokeWidth="1" />
          ))}

          {/* Center Callout Stamp */}
          <rect x="115" y="105" width="90" height="28" fill="#0A0C0C" stroke="#CEA25A" strokeWidth="1.5" />
          <text x="160" y="122" fill="#CEA25A" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
            100 ft × 120 ft
          </text>

          <text x="160" y="225" fill="#CEA25A" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
            12,000 SQ FT · 180 GSM HDPE · UV-PROOF
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'canvasCover') {
    // 20 ft × 80 ft 300 GSM Heavy Canvas Cover
    return (
      <div className="relative w-72 h-56 flex items-center justify-center">
        <svg 
          viewBox="0 0 320 240" 
          className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Extended Rectangular Wicket Canvas */}
          <path 
            d="M 40 85 L 280 65 L 270 170 L 50 185 Z" 
            fill="#8A6726" 
            fillOpacity="0.8"
            stroke="#CEA25A" 
            strokeWidth="2.5" 
          />

          {/* Canvas Fabric Weave Texture Simulation */}
          <path 
            d="M 50 110 L 277 90 M 50 135 L 275 115 M 50 160 L 272 140" 
            stroke="#E8CFA0" 
            strokeOpacity="0.3" 
            strokeWidth="1.5" 
          />
          <path 
            d="M 100 80 L 105 180 M 160 75 L 160 177 M 220 70 L 215 174" 
            stroke="#E8CFA0" 
            strokeOpacity="0.3" 
            strokeWidth="1.5" 
          />

          {/* Heavy Reinforced Edge Binding with Eyelets */}
          {[
            [40, 85], [100, 80], [160, 75], [220, 70], [280, 65],
            [270, 170], [215, 174], [160, 177], [105, 180], [50, 185]
          ].map(([x, y], idx) => (
            <circle key={idx} cx={x} cy={y} r="3" fill="#CEA25A" stroke="#1F2426" strokeWidth="1" />
          ))}

          <text x="160" y="130" fill="#FFFFFF" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
            20 ft × 80 ft (300 GSM)
          </text>
          <text x="160" y="225" fill="#CEA25A" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
            104 UNITS DELIVERED · NATIONWIDE FIRST-CLASS
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'sightScreen') {
    // 25 ft × 13 ft Mobile Sight Screen with 4 Pneumatic Tyres
    return (
      <div className="relative w-72 h-56 flex items-center justify-center">
        <svg 
          viewBox="0 0 320 240" 
          className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Base Frame M.S. Angle Truss */}
          <rect x="40" y="50" width="240" height="120" fill="#0A0C0C" stroke="#CEA25A" strokeWidth="3" />

          {/* 3 Modular Screen Panels */}
          <line x1="120" y1="50" x2="120" y2="170" stroke="#CEA25A" strokeWidth="2.5" />
          <line x1="200" y1="50" x2="200" y2="170" stroke="#CEA25A" strokeWidth="2.5" />

          {/* Dual Black & White Reversible Canvas Panels */}
          <rect x="45" y="55" width="70" height="110" fill="#FFFFFF" fillOpacity="0.95" />
          <rect x="125" y="55" width="70" height="110" fill="#15181A" />
          <rect x="205" y="55" width="70" height="110" fill="#FFFFFF" fillOpacity="0.95" />

          {/* Mild Steel Round Pipe Truss Bracing */}
          <line x1="40" y1="50" x2="120" y2="170" stroke="#CEA25A" strokeWidth="1" strokeOpacity="0.4" />
          <line x1="120" y1="50" x2="200" y2="170" stroke="#CEA25A" strokeWidth="1" strokeOpacity="0.4" />
          <line x1="200" y1="50" x2="280" y2="170" stroke="#CEA25A" strokeWidth="1" strokeOpacity="0.4" />

          {/* Heavy Base Chassis & 4 Pneumatic Wheels */}
          <line x1="30" y1="170" x2="290" y2="170" stroke="#CEA25A" strokeWidth="4" />
          <circle cx="60" cy="188" r="14" fill="#15181A" stroke="#CEA25A" strokeWidth="2.5" />
          <circle cx="60" cy="188" r="5" fill="#CEA25A" />
          <circle cx="100" cy="188" r="14" fill="#15181A" stroke="#CEA25A" strokeWidth="2.5" />
          <circle cx="100" cy="188" r="5" fill="#CEA25A" />
          <circle cx="220" cy="188" r="14" fill="#15181A" stroke="#CEA25A" strokeWidth="2.5" />
          <circle cx="220" cy="188" r="5" fill="#CEA25A" />
          <circle cx="260" cy="188" r="14" fill="#15181A" stroke="#CEA25A" strokeWidth="2.5" />
          <circle cx="260" cy="188" r="5" fill="#CEA25A" />

          {/* Steering Handlebar */}
          <line x1="35" y1="170" x2="15" y2="140" stroke="#CEA25A" strokeWidth="3" strokeLinecap="round" />
          <line x1="8" y1="140" x2="22" y2="140" stroke="#CEA25A" strokeWidth="4" strokeLinecap="round" />

          <text x="160" y="225" fill="#D9B678" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
            25 ft × 13 ft · 4 AIR-TUBE TYRES · B&W CANVASES
          </text>
        </svg>
      </div>
    );
  }

  // fieldingNets: 100 ft × 10 ft Fielding Protection Nets
  return (
    <div className="relative w-72 h-56 flex items-center justify-center">
      <svg 
        viewBox="0 0 320 240" 
        className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Stadium Upright Stanchion Poles */}
        <line x1="40" y1="30" x2="40" y2="195" stroke="#CEA25A" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="120" y1="30" x2="120" y2="195" stroke="#CEA25A" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.7" />
        <line x1="200" y1="30" x2="200" y2="195" stroke="#CEA25A" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.7" />
        <line x1="280" y1="30" x2="280" y2="195" stroke="#CEA25A" strokeWidth="4.5" strokeLinecap="round" />

        {/* 5mm Braided Boundary Cables (Top & Bottom) */}
        <line x1="40" y1="45" x2="280" y2="45" stroke="#CEA25A" strokeWidth="3" />
        <line x1="40" y1="180" x2="280" y2="180" stroke="#CEA25A" strokeWidth="3" />

        {/* 3-Way Knitted Polyamide Mesh Pattern */}
        <g stroke="#CEA25A" strokeWidth="1" strokeOpacity="0.6">
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={`h-${i}`} x1="40" y1={45 + i * 11} x2="280" y2={45 + i * 11} />
          ))}
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={`v-${i}`} x1={40 + i * 12} y1="45" x2={40 + i * 12} y2="180" />
          ))}
          {Array.from({ length: 14 }).map((_, i) => (
            <line key={`d1-${i}`} x1={40 + i * 18} y1="45" x2={100 + i * 18} y2="180" strokeDasharray="3 3" />
          ))}
        </g>

        {/* Ballistic Impact Graphic Test Symbol */}
        <circle cx="160" cy="110" r="16" fill="rgba(245, 202, 18, 0.15)" stroke="#CEA25A" strokeWidth="2" strokeDasharray="3 3" />
        <circle cx="160" cy="110" r="6" fill="#8A6726" />

        <text x="160" y="225" fill="#CEA25A" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
          100 ft × 10 ft · 5mm 3-WAY KNITTED POLYAMIDE
        </text>
      </svg>
    </div>
  );
};
