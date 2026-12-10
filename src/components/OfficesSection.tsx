import React, { useState, useEffect } from 'react';
import { GLOBAL_OFFICES, FAQS } from '../data/content';
import { Clock, MapPin, Phone, Mail, ChevronDown, ChevronUp, Globe2, ShieldCheck } from 'lucide-react';
import { RevealGroup } from '../motion/RevealGroup';

export const OfficesSection: React.FC = () => {
  const [times, setTimes] = useState<{ [city: string]: string }>({});
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const updateTimes = () => {
      const newTimes: { [city: string]: string } = {};
      const now = new Date();

      GLOBAL_OFFICES.forEach((office) => {
        try {
          const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: office.timezone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
          });
          newTimes[office.city] = formatter.format(now);
        } catch {
          newTimes[office.city] = 'Local Time';
        }
      });
      setTimes(newTimes);
    };

    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="offices" className="py-24 sm:py-32 bg-[var(--paper)] border-t border-[var(--line)] relative">
      <div className="max-w-7xl mx-auto px-6 space-y-24">
        
        {/* Global Hubs Grid */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-[var(--line)]">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs font-mono uppercase tracking-widest text-[var(--gold-deep)]">
                08 · Global Command
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--ink)]">
                Three Strategic Hubs. Unbroken 24-Hour Execution.
              </h2>
              <p className="text-base text-[var(--body)]">
                Coordinated across the Americas, Middle East, and South Asia to provide follow-the-sun creative iteration, rapid engineering turnaround, and localized procurement authority.
              </p>
            </div>
          </div>

          <RevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {GLOBAL_OFFICES.map((office) => (
              <div 
                key={office.city}
                className="bg-[var(--bone)]/80 border border-[var(--line)] p-8 flex flex-col justify-between space-y-6 hover:border-[var(--gold)]/60 hover:shadow-xl hover:shadow-black/25 transition-all"
              >
                <div className="space-y-4">
                  
                  {/* City + Live Clock */}
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-xs font-mono text-[var(--gold-deep)] uppercase tracking-wider">{office.country}</div>
                      <h3 className="text-2xl font-bold text-[var(--ink)] mt-0.5">{office.city}</h3>
                    </div>
                    <div className="p-2.5 bg-[var(--paper)] border border-[var(--line-strong)] text-right shadow-sm">
                      <div className="flex items-center gap-1.5 text-xs text-[var(--body)] font-mono">
                        <Clock className="w-3.5 h-3.5 text-[var(--gold-deep)]" />
                        <span className="tabular-nums font-semibold">{times[office.city] || '--:--:--'}</span>
                      </div>
                      <div className="text-[10px] text-[var(--muted)] font-mono mt-0.5">{office.timezone}</div>
                    </div>
                  </div>

                  <div className="text-xs text-[var(--gold-deep)]/90 font-mono">
                    {office.status}
                  </div>

                  <div className="pt-4 border-t border-[var(--line)] space-y-3 text-xs text-[var(--body)]">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[var(--muted)] shrink-0 mt-0.5" />
                      <span>{office.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-[var(--muted)] shrink-0" />
                      <a href={`tel:${office.phone}`} className="hover:text-[var(--gold-deep)] transition-colors">
                        {office.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-[var(--muted)] shrink-0" />
                      <a href={`mailto:${office.email}`} className="hover:text-[var(--gold-deep)] transition-colors font-mono">
                        {office.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between text-[11px] text-[var(--muted)] font-mono">
                  <span>Direct Routing Available</span>
                  <span className="text-emerald-400">● Active</span>
                </div>
              </div>
            ))}
          </RevealGroup>
        </div>

        {/* FAQs Accordion */}
        <div className="pt-12 border-t border-[var(--line)]">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <div className="text-xs font-mono uppercase tracking-widest text-[var(--gold-deep)]">
                09 · Frequently Addressed Matters
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)]">
                Execution, Governance & Engagement Standards
              </h3>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-[var(--line)] bg-[var(--bone)]/70 overflow-hidden transition-colors"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-white/[0.04] transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-[var(--ink)]">
                        {faq.question}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[var(--gold-deep)] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[var(--muted)] shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-xs sm:text-sm text-[var(--muted)] leading-relaxed border-t border-[var(--line)] pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
