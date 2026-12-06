import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ShieldCheck, Sparkles } from 'lucide-react';
import { VERIFIED_METRICS } from '../data/content';
import { QuoteDraft, ServiceFamily } from '../types';
import { ASSETS } from '../assets';

interface HeroProps {
  onOpenQuoteWithDraft: (draft: QuoteDraft) => void;
}

const TICKER_ITEMS = [
  'DIGITAL GROWTH',
  'REACT 19 SYSTEMS',
  '8K CGI ARCHITECTURE',
  'BESPOKE AWARDS',
  'GLOBAL PROCUREMENT'
];

const SERVICE_CHOICES: { [key: string]: { id: string; name: string; family: ServiceFamily } } = {
  'Digital Growth': { id: 'digital-marketing', name: 'Digital Marketing & Paid Media', family: 'digital-growth' },
  'Website & Mobile': { id: 'website-development', name: 'Website & Mobile Systems', family: 'digital-growth' },
  '3D CGI & Architecture': { id: '3d-visualization-animation', name: '3D Architectural Visualization & CGI', family: 'architecture-visualization' },
  'Gifts & Awards': { id: 'gifts-awards-trophies', name: 'Corporate Gifts, Awards & Trophies', family: 'creative-production' },
  'Technical Procurement': { id: 'technical-procurement', name: 'Technical Solutions & Procurement', family: 'technical-procurement' }
};

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteWithDraft }) => {
  const [tickerIndex, setTickerIndex] = useState(0);
  const [quickEmail, setQuickEmail] = useState('');
  const [quickServiceKey, setQuickServiceKey] = useState('Digital Growth');
  const [quickSubmitted, setQuickSubmitted] = useState(false);

  useEffect(() => {
    // 2.8s total cycle: 1.8s hold + 1.0s outExpo roll
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % TICKER_ITEMS.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickEmail.trim()) return;

    const mapped = SERVICE_CHOICES[quickServiceKey] || SERVICE_CHOICES['Digital Growth'];
    const draft: QuoteDraft = {
      email: quickEmail.trim(),
      serviceId: mapped.id,
      serviceName: mapped.name,
      serviceFamily: mapped.family
    };

    setQuickSubmitted(true);
    setTimeout(() => {
      onOpenQuoteWithDraft(draft);
      setQuickSubmitted(false);
    }, 200);
  };

  return (
    <section className="relative pt-36 pb-16 md:pt-44 md:pb-24 overflow-hidden bg-[var(--paper)] text-[var(--ink)] transition-colors">
      {/* Ambient background light matching logo teal */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] bg-gradient-to-b from-[var(--bone)]/40 via-[var(--bone)]/40 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-12">
        
        {/* Kicker with Official Logo icon */}
        <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-[var(--gold-deep)] font-mono font-semibold">
          <img 
            src={ASSETS.officialLogo} 
            alt="" 
            aria-hidden="true" 
            className="w-5 h-5 rounded object-cover border border-[var(--gold)]/40" 
          />
          <span>Global Growth & Production Infrastructure</span>
          <span aria-hidden="true" className="text-[var(--ink)]/30">·</span>
          <span className="text-[var(--body)]">USA · UAE · Pakistan</span>
        </div>

        {/* Massive Rolling Headline (Buzz Interactive Match) */}
        <div className="space-y-3">
          <div className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[var(--ink)]">
            WE ENGINEER
          </div>

          {/* Reserved-Height Overflow-Constrained Ticker Stack with Official Logo Gold */}
          <div 
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tighter text-[var(--gold-deep)] h-[1.3em] overflow-hidden relative select-none"
            aria-label="We engineer Digital Growth, React 19 Systems, 8K CGI Architecture, Bespoke Awards, and Global Procurement."
          >
            <div
              className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: `translateY(-${tickerIndex * 20}%)`
              }}
            >
              {TICKER_ITEMS.map((item, idx) => (
                <div 
                  key={idx}
                  className="h-[1.3em] flex items-center leading-none text-[var(--gold-deep)] whitespace-nowrap drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[var(--ink)]">
            FOR MARKET LEADERS.
          </div>
        </div>

        {/* Narrative & Direct Scoping Intake */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-base sm:text-lg text-[var(--body)] leading-relaxed max-w-xl">
              Vision Thrive unites full-funnel performance advertising, bespoke React web systems, photorealistic architectural CGI, and certified enterprise hardware procurement across 3 global coordination hubs.
            </p>
            <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
              <ShieldCheck className="w-4 h-4 text-[var(--gold-deep)] shrink-0" />
              <span>Direct regional routing to New York, Dubai, or Lahore within 24 hours.</span>
            </div>
          </div>

          {/* Quick Intake Form */}
          <div className="lg:col-span-6">
            <form onSubmit={handleQuickSubmit} className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-2">
                <label htmlFor="hero-quick-email" className="sr-only">Corporate Email</label>
                <input 
                  id="hero-quick-email"
                  type="email" 
                  value={quickEmail}
                  onChange={(e) => setQuickEmail(e.target.value)}
                  placeholder="Enter corporate email..." 
                  required
                  className="flex-1 bg-[var(--bone)]/80 border border-[var(--line-strong)] px-4 py-3.5 text-sm text-[var(--ink)] placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-[var(--gold)] shadow-inner"
                />
                <label htmlFor="hero-quick-service" className="sr-only">Service Selection</label>
                <select
                  id="hero-quick-service"
                  value={quickServiceKey}
                  onChange={(e) => setQuickServiceKey(e.target.value)}
                  className="bg-[var(--bone)] border border-[var(--line-strong)] px-3 py-3.5 text-xs text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)] cursor-pointer shadow-inner"
                >
                  {Object.keys(SERVICE_CHOICES).map((key) => (
                    <option key={key} value={key}>{key}</option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider bg-[var(--gold)] text-[var(--on-gold)] hover:bg-[var(--gold-hover)] transition-colors shrink-0 flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--gold)] shadow-md shadow-[var(--gold)]/20"
                >
                  {quickSubmitted ? 'Connecting...' : 'Begin RFP'}
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Verified KPI Strip */}
        <div className="pt-8 border-t border-[var(--line-strong)] grid grid-cols-2 md:grid-cols-4 gap-6">
          {VERIFIED_METRICS.map((metric, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] font-mono tracking-tight tabular-nums">
                {metric.value}
              </div>
              <div className="text-xs text-[var(--muted)] font-medium">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
