import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES, SERVICE_FAMILIES } from '../data/content';
import { ServiceItem, QuoteDraft } from '../types';
import { ArrowUpRight, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onSelectServiceWithDraft: (draft: QuoteDraft) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceWithDraft }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [isMobileOrReduced, setIsMobileOrReduced] = useState(false);
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);

  useEffect(() => {
    const checkViewport = () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isCompact = window.innerWidth < 1024;
      setIsMobileOrReduced(prefersReduced || isCompact);
    };

    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  // GSAP Horizontal Pinned Scroll
  useEffect(() => {
    if (isMobileOrReduced) return;

    const track = trackRef.current;
    const horizontalContainer = horizontalRef.current;
    if (!track || !horizontalContainer) return;

    const ctx = gsap.context(() => {
      const getScrollAmount = () => {
        return -(horizontalContainer.scrollWidth - window.innerWidth + 120);
      };

      gsap.to(horizontalContainer, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.width = `${self.progress * 100}%`;
            }
          }
        }
      });
    }, track);

    return () => ctx.revert();
  }, [isMobileOrReduced]);

  const handleBuildRfp = (service: ServiceItem) => {
    onSelectServiceWithDraft({
      serviceId: service.id,
      serviceName: service.name,
      serviceFamily: service.family
    });
  };

  return (
    <section 
      id="services" 
      ref={trackRef} 
      className={`relative w-full bg-[var(--paper)] text-[var(--ink)] ${
        isMobileOrReduced ? 'py-20 px-6' : 'h-[250vh]'
      }`}
    >
      {/* Desktop Sticky Stage */}
      <div 
        className={`${
          isMobileOrReduced ? 'relative' : 'sticky top-0 h-screen overflow-hidden flex flex-col justify-between pt-24 pb-12'
        }`}
      >
        {/* Sticky Top Header */}
        <div className="max-w-7xl mx-auto px-6 w-full flex items-end justify-between border-b border-[var(--line-strong)] pb-4 shrink-0">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[var(--gold-deep)]">
              01 · Integrated Disciplines
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[var(--ink)] mt-1">
              {SERVICE_FAMILIES.length} Core Families. {SERVICES.length} Specialized Divisions.
            </h2>
          </div>

          {!isMobileOrReduced && (
            <div className="flex items-center gap-3 font-mono text-xs text-[var(--muted)]">
              <span>Horizontal Scroll Journey</span>
              <div className="w-24 h-1.5 bg-[var(--line-strong)] overflow-hidden relative">
                <div ref={progressBarRef} className="h-full bg-[var(--gold)] transition-all duration-100 w-0" />
              </div>
            </div>
          )}
        </div>

        {/* Content Container */}
        {isMobileOrReduced ? (
          /* Mobile Stacked Layout */
          <div className="max-w-4xl mx-auto space-y-12 mt-12">
            {SERVICE_FAMILIES.map((family) => {
              const familyServices = SERVICES.filter((s) => s.family === family.id);
              return (
                <div key={family.id} className="space-y-4">
                  <div className="border-b border-[var(--gold)]/40 pb-2">
                    <h3 className="text-xl font-bold text-[var(--gold-deep)]">{family.name}</h3>
                    <p className="text-xs text-[var(--body)]">{family.subtitle}</p>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    {familyServices.map((srv) => (
                      <div key={srv.id} className="p-6 bg-[var(--bone)]/90 border border-[var(--line)] space-y-3 shadow-lg">
                        <div className="flex items-center justify-between">
                          <h4 className="text-lg font-bold text-[var(--ink)]">{srv.name}</h4>
                          <span className="text-xs text-[var(--gold-deep)] font-mono font-semibold">{srv.metrics}</span>
                        </div>
                        <p className="text-xs text-[var(--body)]">{srv.description}</p>
                        
                        {/* Expandable Platform & Channel Detail */}
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() => setExpandedServiceId(expandedServiceId === srv.id ? null : srv.id)}
                            className="text-[11px] font-mono text-[var(--gold-deep)] hover:text-[var(--gold-deep)] flex items-center gap-1 cursor-pointer"
                          >
                            <span>{expandedServiceId === srv.id ? 'Hide Channels' : `View Platforms (${srv.channelsOrTech.length})`}</span>
                            <span>{expandedServiceId === srv.id ? '↑' : '↓'}</span>
                          </button>

                          {expandedServiceId === srv.id && (
                            <div className="mt-2 p-2 bg-[var(--paper)] border border-[var(--line)] flex flex-wrap gap-1">
                              {srv.channelsOrTech.map((channel, cIdx) => (
                                <span key={cIdx} className="px-2 py-0.5 bg-[var(--bone)] border border-[var(--line)] text-[10px] font-mono text-[var(--body)]">
                                  {channel}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleBuildRfp(srv)}
                          className="px-4 py-2 bg-[var(--gold)] text-[var(--on-gold)] hover:bg-[var(--gold-hover)] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-md"
                        >
                          <span>Build RFP</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Desktop Horizontal Scrolling Sequence */
          <div className="w-full flex-1 flex items-center overflow-visible pl-12 pr-24">
            <div 
              ref={horizontalRef} 
              className="flex items-stretch gap-8 will-change-transform select-none"
            >
              {SERVICE_FAMILIES.map((family, fIdx) => {
                const familyServices = SERVICES.filter((s) => s.family === family.id);
                return (
                  <div 
                    key={family.id}
                    className="flex items-stretch gap-6 border-l border-[var(--line-strong)] pl-8 shrink-0"
                  >
                    {/* Family Station Masthead */}
                    <div className="w-64 flex flex-col justify-between py-6 pr-4 shrink-0">
                      <div className="space-y-2">
                        <div className="text-xs font-mono text-[var(--gold-deep)] font-bold uppercase tracking-wider">
                          Family 0{fIdx + 1}
                        </div>
                        <h3 className="text-3xl font-black text-[var(--ink)] leading-tight">
                          {family.name}
                        </h3>
                        <p className="text-xs text-[var(--body)] leading-relaxed pt-2">
                          {family.subtitle}
                        </p>
                      </div>
                      <div className="text-xs font-mono text-[var(--muted)]">
                        {family.count}
                      </div>
                    </div>

                    {/* Service Cards for this Family */}
                    {familyServices.map((service) => (
                      <div
                        key={service.id}
                        className="w-[420px] bg-[var(--bone)]/80 border border-[var(--line)] p-8 flex flex-col justify-between space-y-6 hover:border-[var(--gold)]/60 hover:bg-[var(--bone)] transition-all shrink-0 shadow-xl"
                      >
                        <div className="space-y-4">
                          <div className="flex items-center justify-between text-xs font-mono text-[var(--muted)]">
                            <span className="text-[var(--gold-deep)] uppercase tracking-widest font-semibold">Division Spec</span>
                            <span className="tabular-nums">{String(SERVICES.findIndex((s) => s.id === service.id) + 1).padStart(2, '0')} / {String(SERVICES.length).padStart(2, '0')}</span>
                          </div>

                          <h4 className="text-2xl font-bold text-[var(--ink)] tracking-tight">
                            {service.name}
                          </h4>

                          <p className="text-xs sm:text-sm text-[var(--body)] leading-relaxed">
                            {service.description}
                          </p>

                          {/* Key Deliverables */}
                          <div className="pt-2 space-y-2">
                            <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted)]">
                              Core Scope
                            </div>
                            <div className="space-y-1.5">
                              {service.deliverables.slice(0, 3).map((del, dIdx) => (
                                <div key={dIdx} className="flex items-start gap-2 text-xs text-[var(--ink)]">
                                  <Check className="w-3.5 h-3.5 text-[var(--gold-deep)] shrink-0 mt-0.5" />
                                  <span className="truncate">{del}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Expandable Platform & Channel Detail */}
                          <div className="pt-2">
                            <button
                              type="button"
                              onClick={() => setExpandedServiceId(expandedServiceId === service.id ? null : service.id)}
                              className="text-[11px] font-mono text-[var(--gold-deep)] hover:text-[var(--gold-deep)] flex items-center gap-1 cursor-pointer"
                            >
                              <span>{expandedServiceId === service.id ? 'Hide Channels' : `View Platforms (${service.channelsOrTech.length})`}</span>
                              <span>{expandedServiceId === service.id ? '↑' : '↓'}</span>
                            </button>

                            {expandedServiceId === service.id && (
                              <div className="mt-2 p-2.5 bg-[var(--paper)] border border-[var(--line)] flex flex-wrap gap-1.5 animate-[fadeIn_0.2s_ease-out]">
                                {service.channelsOrTech.map((channel, cIdx) => (
                                  <span key={cIdx} className="px-2 py-0.5 bg-[var(--bone)] border border-[var(--line)] text-[10px] font-mono text-[var(--body)]">
                                    {channel}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Benchmark & Action */}
                        <div className="pt-4 border-t border-[var(--line-strong)] flex items-center justify-between gap-4">
                          <div>
                            <div className="text-[10px] font-mono uppercase text-[var(--muted)]">Target Benchmark</div>
                            <div className="text-xs font-bold text-[var(--gold-deep)] truncate max-w-[200px]">{service.metrics}</div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleBuildRfp(service)}
                            className="px-4 py-2.5 bg-[var(--gold)] hover:bg-[var(--gold-hover)] text-[var(--on-gold)] text-xs font-bold uppercase tracking-wider shrink-0 transition-transform active:scale-95 flex items-center gap-1.5 cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--gold)] shadow-md shadow-[var(--gold)]/20"
                          >
                            <span>Build RFP</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
