import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_FAMILIES, SERVICES } from '../data/content';
import { ASSETS } from '../assets';
import { Photo } from './Photo';
import { Reveal } from '../motion/Reveal';

/**
 * The landing page's blocks, Phase B of docs/landing-redesign-plan.md.
 *
 * The page leads with pictures because the studio owns 25 trophy photographs
 * and 26 project screenshots and the old hero used none of them. Everything
 * here is a summary that routes onward; the full sections live on their own
 * pages.
 */

/* ------------------------------------------------------------------ */
/* Credentials                                                         */
/* ------------------------------------------------------------------ */

const CREDENTIALS = [
  { value: 'PCB', label: 'Official trophy supplier' },
  { value: '28', label: 'First-class venues served' },
  { value: '11', label: 'Disciplines under one roof' },
  { value: '3', label: 'Hubs — New York, Dubai, Lahore' }
];

export const CredentialStrip: React.FC = () => (
  <section className="border-y border-[var(--line)] bg-[var(--bone)]">
    <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
      {CREDENTIALS.map((c, i) => (
        <Reveal key={c.label} delay={i * 80} distance={18} className="flex items-baseline gap-3">
          <div className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--gold-deep)] shrink-0">
            {c.value}
          </div>
          <div className="text-[11px] sm:text-xs leading-snug text-[var(--muted)] uppercase tracking-wider font-mono">
            {c.label}
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Four service families                                               */
/* ------------------------------------------------------------------ */

/**
 * One image per family, picked by looking at the files rather than trusting
 * the names. Two corrections came out of that: the tender capture is a
 * specification document, which reads as noise behind a card and carries
 * detail that does not belong on a landing page; and Eclipse Sun Systems is
 * itself a public-sector technology procurement firm, so its site is the
 * truthful picture for the procurement family rather than for digital growth.
 */
const FAMILY_IMAGE: Record<string, string> = {
  'digital-growth': ASSETS.projectCommerce,
  'creative-production': ASSETS.trophyT052,
  'architecture-visualization': ASSETS.projectArchViz,
  'technical-procurement': ASSETS.projectEssOverview
};

/** Where each family's detail lives now. */
const FAMILY_ROUTE: Record<string, string> = {
  'digital-growth': '/services#digital-growth',
  'creative-production': '/services#creative-production',
  'architecture-visualization': '/services#architecture-visualization',
  'technical-procurement': '/services#technical-procurement'
};

export const ServiceFamilies: React.FC = () => (
  <section className="py-20 sm:py-28 bg-[var(--paper)]">
    <div className="max-w-7xl mx-auto px-6">
      <Reveal className="flex flex-wrap items-end justify-between gap-6 pb-10 border-b border-[var(--line)]">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-[var(--gold-deep)]">
            What we do
          </div>
          <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-[var(--ink)]">
            Four families. {SERVICES.length} divisions.
          </h2>
        </div>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--ink)] hover:text-[var(--gold-deep)] transition-colors"
        >
          All services
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
        {SERVICE_FAMILIES.map((family, i) => {
          // Counted from the data rather than read off the stored label: the
          // stored counts add up to nine and there are ten divisions.
          const count = SERVICES.filter((s) => s.family === family.id).length;
          return (
            <Reveal key={family.id} delay={i * 110} className="flex">
            <Link
              to={FAMILY_ROUTE[family.id] ?? '/services'}
              className="group relative overflow-hidden rounded-2xl border border-[var(--line)] hover:border-[var(--gold)]/60 transition-colors min-h-[300px] sm:min-h-[340px] flex items-end on-ink"
            >
              <Photo
                src={FAMILY_IMAGE[family.id]}
                sizes="(min-width: 640px) 50vw, 100vw"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(0deg,rgba(10,12,12,0.94)_0%,rgba(10,12,12,0.62)_46%,rgba(10,12,12,0.18)_100%)]"
              />
              <div className="relative p-6 sm:p-7 w-full">
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--gold)]">
                  {count} {count === 1 ? 'division' : 'divisions'}
                </div>
                <h3 className="mt-2 text-xl sm:text-2xl font-bold text-white">{family.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75 max-w-md">
                  {family.subtitle}
                </p>
              </div>
            </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Three pieces of work                                                */
/* ------------------------------------------------------------------ */

const WORK = [
  {
    title: 'Hirra Pharmaceutical Laboratories',
    kind: 'Corporate site & formulation directory',
    image: ASSETS.projectHplOverview
  },
  {
    title: 'Legend Labs',
    kind: 'Interactive educational platform',
    image: ASSETS.projectLegendLabsOverview
  },
  {
    title: 'Rellio',
    kind: 'Scripture reader — in development',
    image: ASSETS.projectRellioOverview
  }
];

export const WorkTiles: React.FC = () => (
  <section className="py-20 sm:py-28 bg-[var(--bone)] border-y border-[var(--line)]">
    <div className="max-w-7xl mx-auto px-6">
      <Reveal className="flex flex-wrap items-end justify-between gap-6 pb-10 border-b border-[var(--line)]">
        <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[var(--ink)]">
          Recent work.
        </h2>
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--ink)] hover:text-[var(--gold-deep)] transition-colors"
        >
          All work
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
        {WORK.map((item, i) => (
          <Reveal key={item.title} delay={i * 110}>
          <Link to="/work" className="group block">
            <div className="relative overflow-hidden rounded-xl border border-[var(--line)] aspect-[4/3] bg-[var(--paper)]">
              <Photo
                src={item.image}
                sizes="(min-width: 768px) 33vw, 100vw"
                alt={`${item.title} — ${item.kind}`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </div>
            <div className="mt-4">
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--muted)]">
                {item.kind}
              </div>
              <h3 className="mt-1.5 text-lg font-bold text-[var(--ink)] group-hover:text-[var(--gold-deep)] transition-colors">
                {item.title}
              </h3>
            </div>
          </Link>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* One proof figure                                                    */
/* ------------------------------------------------------------------ */

/**
 * Read off a single Google Ads total row, all three from the same row. The
 * conversions column on that report is deliberately left out: a platform
 * conversion count is not a count of customers, sales or qualified leads.
 */
const PROOF = [
  { value: '151,202', label: 'Clicks' },
  { value: '2,603,774', label: 'Impressions' },
  { value: '5.81%', label: 'Click-through rate' }
];

export const ProofBand: React.FC = () => (
  <section className="on-ink bg-[var(--ink)] py-20 sm:py-28">
    <div className="max-w-7xl mx-auto px-6">
      <Reveal>
        <div className="text-xs font-mono uppercase tracking-widest text-[var(--gold)]">
          Verified performance
        </div>
        <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-white max-w-3xl">
          One report. Three numbers. Read straight off the total row.
        </h2>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6 border-t border-white/15 pt-10">
        {PROOF.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 130}>
            <div className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[var(--gold)]">
              {stat.value}
            </div>
            <div className="mt-2 text-xs font-mono uppercase tracking-wider text-white/60">
              {stat.label}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
      <p className="mt-10 text-sm leading-relaxed text-white/60 max-w-2xl">
        A single Google Ads report, not a sum across screenshots. The full archive —
        29 captures with their reporting periods, caveats and provenance — is published
        rather than summarised.
      </p>

      <Link
        to="/proof"
        className="mt-8 inline-flex items-center gap-2 px-6 py-4 border border-white/35 hover:border-[var(--gold)] text-white text-xs font-mono uppercase tracking-wider transition-colors"
      >
        See the evidence
        <ArrowUpRight className="w-3.5 h-3.5" />
      </Link>
      </Reveal>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Close                                                               */
/* ------------------------------------------------------------------ */

export const ContactCta: React.FC<{ onOpenQuote: () => void }> = ({ onOpenQuote }) => (
  <section className="py-20 sm:py-28 bg-[var(--paper)]">
    <div className="max-w-7xl mx-auto px-6">
      <Reveal>
      <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[var(--ink)] max-w-3xl">
        Tell us what you need built.
      </h2>
      <p className="mt-5 text-base sm:text-lg text-[var(--body)] max-w-xl leading-relaxed">
        One team across New York, Dubai and Lahore. Send the brief and you will get a
        scoped response, not a brochure.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onOpenQuote}
          className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[var(--ink)] hover:bg-[var(--gold-deep)] text-[var(--paper)] text-xs font-mono font-bold uppercase tracking-wider transition-colors"
        >
          <span>Start a project</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-[var(--line-strong)] hover:border-[var(--gold)] text-[var(--ink)] text-xs font-mono uppercase tracking-wider transition-colors"
        >
          Our hubs
        </Link>
      </div>
      </Reveal>
    </div>
  </section>
);
