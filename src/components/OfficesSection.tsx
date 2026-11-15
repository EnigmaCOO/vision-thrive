import React, { useState, useEffect } from 'react';
import { GLOBAL_OFFICES, FAQS } from '../data/content';
import { Clock, MapPin, Phone, Mail, ChevronDown, ChevronUp, Globe2, ShieldCheck } from 'lucide-react';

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
    <section id="offices" className="py-24 sm:py-32 bg-[#053E4A] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 space-y-24">
        
        {/* Global Hubs Grid */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-white/10">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs font-mono uppercase tracking-widest text-[#F5CA12]">
                04 · Global Command
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                Three Strategic Hubs. Unbroken 24-Hour Execution.
              </h2>
              <p className="text-base text-slate-200">
                Coordinated across the Americas, Middle East, and South Asia to provide follow-the-sun creative iteration, rapid engineering turnaround, and localized procurement authority.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {GLOBAL_OFFICES.map((office) => (
              <div 
                key={office.city}
                className="bg-[#032A33]/80 border border-white/10 p-8 flex flex-col justify-between space-y-6 hover:border-[#F5CA12]/60 hover:shadow-xl hover:shadow-black/25 transition-all"
              >
                <div className="space-y-4">
                  
                  {/* City + Live Clock */}
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-xs font-mono text-[#F5CA12] uppercase tracking-wider">{office.country}</div>
                      <h3 className="text-2xl font-bold text-white mt-0.5">{office.city}</h3>
                    </div>
                    <div className="p-2.5 bg-[#053E4A] border border-white/15 text-right shadow-sm">
                      <div className="flex items-center gap-1.5 text-xs text-slate-200 font-mono">
                        <Clock className="w-3.5 h-3.5 text-[#F5CA12]" />
                        <span className="tabular-nums font-semibold">{times[office.city] || '--:--:--'}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">{office.timezone}</div>
                    </div>
                  </div>

                  <div className="text-xs text-[#F5CA12]/90 font-mono">
                    {office.status}
                  </div>

                  <div className="pt-4 border-t border-white/10 space-y-3 text-xs text-slate-200">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <span>{office.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                      <a href={`tel:${office.phone}`} className="hover:text-[#F5CA12] transition-colors">
                        {office.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                      <a href={`mailto:${office.email}`} className="hover:text-[#F5CA12] transition-colors font-mono">
                        {office.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>Direct Routing Available</span>
                  <span className="text-emerald-400">● Active</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs Accordion */}
        <div className="pt-12 border-t border-white/10">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <div className="text-xs font-mono uppercase tracking-widest text-[#F5CA12]">
                05 · Frequently Addressed Matters
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Execution, Governance & Engagement Standards
              </h3>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-white/10 bg-[#032A33]/70 overflow-hidden transition-colors"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-white/[0.04] transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-white">
                        {faq.question}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#F5CA12] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-3">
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
