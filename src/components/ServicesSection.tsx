import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { SERVICES, SERVICE_FAMILIES } from '../data/content';
import { ServiceItem, QuoteDraft } from '../types';
import { useHasFinePointer, useReducedMotion } from '../motion';
import { ServiceViz } from './ServiceViz';

interface ServicesSectionProps {
  onSelectServiceWithDraft: (draft: QuoteDraft) => void;
}

/**
 * The capability spine.
 *
 * This replaced a GSAP pinned horizontal scroller. That moved, but nothing in
 * it responded to the reader, which is what made it feel inert. The treatment
 * here follows the "what I do" cards at abdullahfaisal.com: a staggered rise
 * on entry, a shallow pointer-tracked tilt, and a glow that tracks the cursor
 * — motion that answers the pointer rather than only the scrollbar. All ten
 * divisions are visible at once instead of hidden behind a sideways scroll.
 */

/** Reveals a group once, then lets CSS run the staggered rise. */
const useEnter = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  const [entered, setEntered] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) {
      setEntered(true);
      return;
    }
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setEntered(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setEntered(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [reduced]);

  return { ref, entered };
};

const DivisionCard: React.FC<{
  service: ServiceItem;
  index: number;
  total: number;
  delay: number;
  tilt: boolean;
  onBuild: (s: ServiceItem) => void;
}> = ({ service, index, total, delay, tilt, onBuild }) => {
  const [open, setOpen] = useState(false);

  // Feeds the CSS custom properties the glow and tilt read.
  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!tilt) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', `${px * 100}%`);
      el.style.setProperty('--my', `${py * 100}%`);
      el.style.setProperty('--ry', `${(px - 0.5) * 6}deg`);
      el.style.setProperty('--rx', `${(0.5 - py) * 6}deg`);
    },
    [tilt]
  );

  const onPointerLeave = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  }, []);

  return (
    <article
      className="vt-rise"
      style={{ ['--d' as string]: `${delay}ms` }}
    >
      <div
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="vt-card h-full flex flex-col rounded-2xl bg-[var(--paper)] border border-[var(--line)] hover:border-[var(--gold)]/60 p-5 sm:p-6 overflow-hidden"
      >
        <ServiceViz serviceId={service.id} />

        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--muted)]">
            Division
          </span>
          <span className="text-[10px] font-mono tabular-nums text-[var(--muted)]">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>

        <h4 className="mt-3 text-lg sm:text-xl font-bold text-[var(--ink)] leading-snug">
          {service.name}
        </h4>

        <p className="mt-2 text-sm text-[var(--body)] leading-relaxed">
          {service.description}
        </p>

        <ul className="mt-4 space-y-1.5">
          {service.deliverables.slice(0, 3).map((d) => (
            <li key={d} className="flex items-start gap-2 text-xs text-[var(--muted)] leading-relaxed">
              <Check className="w-3.5 h-3.5 text-[var(--gold-deep)] shrink-0 mt-0.5" />
              <span>{d}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="mt-4 self-start inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--gold-deep)] hover:text-[var(--ink)] transition-colors cursor-pointer"
        >
          <Plus
            className={`w-3 h-3 transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
          />
          <span>{open ? 'Hide platforms' : `Platforms (${service.channelsOrTech.length})`}</span>
        </button>

        <div
          className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="flex flex-wrap gap-1.5">
              {service.channelsOrTech.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 bg-[var(--bone)] border border-[var(--line)] text-[10px] font-mono text-[var(--muted)] rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-auto pt-5 flex items-end justify-between gap-3 border-t border-[var(--line)] mt-5">
          <div className="min-w-0">
            <div className="text-[9px] font-mono uppercase tracking-wider text-[var(--muted)]">
              Target benchmark
            </div>
            <div className="text-[11px] font-mono text-[var(--gold-deep)] truncate">
              {service.metrics}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onBuild(service)}
            className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--gold)] hover:text-[var(--on-gold)] text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
          >
            <span>Build RFP</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </article>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceWithDraft
}) => {
  const finePointer = useHasFinePointer();
  const reduced = useReducedMotion();
  const tilt = finePointer && !reduced;

  const handleBuild = (service: ServiceItem) => {
    onSelectServiceWithDraft({
      serviceId: service.id,
      serviceName: service.name,
      serviceFamily: service.family
    });
  };

  return (
    <section id="services" className="py-24 sm:py-32 bg-[var(--paper)] border-t border-[var(--line)]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="pb-10 border-b border-[var(--line)]">
          <div className="text-xs font-mono uppercase tracking-widest text-[var(--gold-deep)]">
            01 · Services · Integrated Disciplines
          </div>
          <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-[var(--ink)]">
            {SERVICE_FAMILIES.length} Core Families. {SERVICES.length} Specialized Divisions.
          </h2>
        </div>

        {/* One block per family */}
        <div className="divide-y divide-[var(--line)]">
          {SERVICE_FAMILIES.map((family, familyIndex) => {
            const divisions = SERVICES.filter((s) => s.family === family.id);
            return (
              <FamilyBlock
                key={family.id}
                family={family}
                familyIndex={familyIndex}
                divisions={divisions}
                tilt={tilt}
                onBuild={handleBuild}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

const FamilyBlock: React.FC<{
  family: (typeof SERVICE_FAMILIES)[number];
  familyIndex: number;
  divisions: ServiceItem[];
  tilt: boolean;
  onBuild: (s: ServiceItem) => void;
}> = ({ family, familyIndex, divisions, tilt, onBuild }) => {
  const { ref, entered } = useEnter<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`vt-stagger py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 ${
        entered ? 'has-entered' : ''
      }`}
    >
      {/* Family rail */}
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28 space-y-3 vt-rise" style={{ ['--d' as string]: '0ms' }}>
          <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--muted)]">
            Family {String(familyIndex + 1).padStart(2, '0')} · {divisions.length}{' '}
            {divisions.length === 1 ? 'division' : 'divisions'}
          </div>
          <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--ink)]">
            {family.name}
          </h3>
          <p className="text-sm text-[var(--body)] leading-relaxed max-w-sm">
            {family.subtitle}
          </p>
        </div>
      </div>

      {/* Divisions */}
      <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {divisions.map((service, i) => (
          <DivisionCard
            key={service.id}
            service={service}
            index={SERVICES.findIndex((s) => s.id === service.id)}
            total={SERVICES.length}
            delay={90 + i * 90}
            tilt={tilt}
            onBuild={onBuild}
          />
        ))}
      </div>
    </div>
  );
};
