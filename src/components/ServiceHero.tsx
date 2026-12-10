import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EASE_OUT_EXPO, useReducedMotion } from '../motion';
import { QuoteDraft } from '../types';

/**
 * Light, services-led opening.
 *
 * The old hero was a 200vh pinned trophy stage, which put one commission in
 * front of the eleven service lines the studio actually sells. This states the
 * offer first and rotates through the disciplines, Buzz-style, on a white
 * ground. No video here on purpose: the hero carries the LCP, and the
 * cinematic band directly below is where the showreel belongs.
 */

const DISCIPLINES = [
  'Digital Marketing',
  'Paid Media',
  'Websites & Apps',
  'Ecommerce',
  'Brand Identity',
  'Motion & Video',
  'Print & Signage',
  'Trophies & Gifts',
  'Town Planning',
  'Architectural CGI',
  'Procurement'
];

interface ServiceHeroProps {
  onOpenQuote: () => void;
  onOpenQuoteWithDraft: (draft: QuoteDraft) => void;
}

export const ServiceHero: React.FC<ServiceHeroProps> = ({ onOpenQuote }) => {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % DISCIPLINES.length), 2400);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <section className="relative bg-[var(--paper)] pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Kicker — the studio's own line, lifted from the showreel */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--muted)]">
          <span className="text-[var(--gold-deep)] font-semibold">Design. Build. Grow.</span>
          <span aria-hidden="true" className="text-[var(--line-strong)]">/</span>
          <span>USA · UAE · Pakistan</span>
        </div>

        {/* Statement with a rotating discipline */}
        <h1 className="mt-8 font-black tracking-[-0.03em] leading-[0.92] text-[var(--ink)] text-[clamp(2.25rem,8.5vw,7.5rem)]">
          <span className="block">Full-service</span>

          <span
            className="block relative overflow-hidden text-[clamp(2rem,7.6vw,6.75rem)]"
            style={{ height: '1.02em' }}
            aria-label={`Disciplines: ${DISCIPLINES.join(', ')}`}
          >
            <span className="sr-only">{DISCIPLINES.join(', ')}</span>
            <span
              aria-hidden="true"
              className="absolute left-0 right-0 top-0 block"
              style={{
                transform: `translateY(-${index * (100 / DISCIPLINES.length)}%)`,
                transition: reduced ? 'none' : `transform 700ms ${EASE_OUT_EXPO}`,
                height: `${DISCIPLINES.length * 100}%`
              }}
            >
              {DISCIPLINES.map((d) => (
                <span
                  key={d}
                  className="flex items-center text-[var(--gold-deep)] whitespace-nowrap"
                  style={{ height: `${100 / DISCIPLINES.length}%` }}
                >
                  {d}
                </span>
              ))}
            </span>
          </span>

          <span className="block">studio.</span>
        </h1>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <p className="lg:col-span-7 text-base sm:text-lg text-[var(--body)] leading-relaxed max-w-2xl">
            Eleven disciplines under one accountable standard — performance marketing and paid
            media, web and mobile engineering, ecommerce, brand identity, motion, print,
            architectural visualisation, town planning, awards manufacturing and technical
            procurement. One team, three continents, work you can check.
          </p>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3">
            <button
              type="button"
              onClick={onOpenQuote}
              className="group inline-flex items-center justify-center gap-2 px-7 py-4 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--gold)] hover:text-[var(--on-gold)] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
            >
              <span>Start a project</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-[var(--line-strong)] text-[var(--ink)] hover:border-[var(--gold)] text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-[var(--gold-deep)]" />
              <span>See all services</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
