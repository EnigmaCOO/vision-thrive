import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Info, Layers, Maximize2, ShieldAlert, X } from 'lucide-react';
import {
  ARCHIVE_EXCLUSIONS,
  ARCHIVE_FILTERS,
  ArchiveCapture,
  ArchiveCategory,
  PAID_MEDIA_ARCHIVE
} from '../data/paidMediaArchive';
import { useBodyScrollLock, useReveal } from '../motion';
import { StageFloat } from './StageFrame';

const TILE_SPAN: Record<ArchiveCapture['tile'], string> = {
  feature: 'col-span-12 lg:col-span-8 row-span-2',
  wide: 'col-span-12 sm:col-span-6 lg:col-span-6',
  tall: 'col-span-12 sm:col-span-6 lg:col-span-4 row-span-2',
  standard: 'col-span-12 sm:col-span-6 lg:col-span-4'
};

const TILE_FRAME: Record<ArchiveCapture['tile'], string> = {
  feature: 'aspect-[16/9]',
  wide: 'aspect-[16/10]',
  tall: 'aspect-[4/5]',
  standard: 'aspect-[4/3]'
};

const CATEGORY_LABEL: Record<ArchiveCategory, string> = {
  'account-dashboard': 'Dashboard',
  'performance-report': 'Report',
  creative: 'Creative',
  meta: 'Meta'
};

const ArchiveTileCard: React.FC<{
  capture: ArchiveCapture;
  index: number;
  onOpen: () => void;
}> = ({ capture, index, onOpen }) => {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const headline = capture.figures[0];

  return (
    <div
      ref={ref}
      className={`${TILE_SPAN[capture.tile]} transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]`}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'translateY(0) scale(1)' : 'translateY(42px) scale(0.975)',
        transitionDelay: `${Math.min(index, 8) * 70}ms`
      }}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${capture.title}`}
        className="group relative block w-full h-full text-left bg-[var(--paper)] border border-[var(--line)] hover:border-[var(--gold)]/60 transition-colors duration-500 cursor-zoom-in overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
      >
        {/* Staged capture */}
        <div className={`relative ${TILE_FRAME[capture.tile]} overflow-hidden`}>
          <StageFloat
            src={capture.src}
            alt={capture.alt}
            width={capture.width}
            height={capture.height}
            parallax={capture.tile === 'feature' ? 26 : 14}
            className="absolute inset-0"
          />

          {/* Badges */}
          <span className="absolute top-3 left-3 px-2 py-0.5 bg-[var(--bone)]/90 border border-[var(--line-strong)] text-[9px] font-mono uppercase tracking-wider text-[var(--gold-deep)]">
            {CATEGORY_LABEL[capture.category]}
          </span>
          {capture.derivative === 'redacted' && (
            <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 bg-[var(--bone)]/90 border border-[var(--gold)]/40 text-[9px] font-mono uppercase tracking-wider text-[var(--gold-deep)]">
              <ShieldAlert className="w-2.5 h-2.5" />
              Redacted
            </span>
          )}
          {capture.featured && capture.derivative !== 'redacted' && (
            <span className="absolute top-3 right-3 px-2 py-0.5 bg-[var(--gold)] text-[9px] font-mono uppercase tracking-wider text-[var(--on-gold)] font-bold">
              Featured
            </span>
          )}

          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2 py-1 bg-[var(--bone)]/90 text-[10px] font-mono uppercase tracking-wider text-[var(--gold-deep)] border border-[var(--line-strong)] opacity-100 md:opacity-0 md:group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
            <Maximize2 className="w-3 h-3" />
            Open
          </span>
        </div>

        {/* Caption rail */}
        <div className="p-4 sm:p-5 space-y-2 border-t border-[var(--line)]">
          <h4 className="text-sm sm:text-base font-bold text-[var(--ink)] group-hover:text-[var(--gold-deep)] transition-colors leading-snug">
            {capture.title}
          </h4>
          {headline && (
            <div className="flex items-baseline gap-2 font-mono">
              <span className="text-[9px] uppercase tracking-wider text-[var(--muted)] shrink-0">
                {headline.label}
              </span>
              <span className="text-xs font-bold text-[var(--gold-deep)] tabular-nums truncate">
                {headline.value}
              </span>
            </div>
          )}
          <p className="text-[11px] text-[var(--muted)] leading-relaxed line-clamp-2">
            {capture.caption}
          </p>
        </div>

        {/* Hairline sweep */}
        <span className="absolute left-0 bottom-0 h-px w-0 bg-[var(--gold)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
      </button>
    </div>
  );
};

export const PaidMediaArchive: React.FC = () => {
  const [filter, setFilter] = useState<ArchiveCategory | 'all'>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visible = useMemo(
    () =>
      filter === 'all'
        ? PAID_MEDIA_ARCHIVE
        : PAID_MEDIA_ARCHIVE.filter((c) => c.category === filter),
    [filter]
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: PAID_MEDIA_ARCHIVE.length };
    for (const c of PAID_MEDIA_ARCHIVE) map[c.category] = (map[c.category] || 0) + 1;
    return map;
  }, []);

  const active = activeIndex === null ? null : visible[activeIndex] ?? null;

  useBodyScrollLock(active !== null);

  const step = useCallback(
    (delta: number) => {
      setActiveIndex((i) => {
        if (i === null) return i;
        return (i + delta + visible.length) % visible.length;
      });
    },
    [visible.length]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, step]);

  return (
    <div className="space-y-10">
      {/* Archive header + filter rail */}
      <div className="space-y-6">
        <div className="space-y-2 max-w-3xl">
          <div className="text-xs font-mono uppercase tracking-widest text-[var(--gold-deep)]">
            The Full Archive · {PAID_MEDIA_ARCHIVE.length} Captures
          </div>
          <h3 className="text-2xl sm:text-4xl font-black tracking-tight text-[var(--ink)] uppercase">
            Every screen we can show you
          </h3>
          <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
            Dashboards, exported reports and live ads, each opened on its own stage with the
            figures legible in that one capture. Nothing here is added to anything else: the set
            carries no confirmed, non-overlapping reporting periods.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-[var(--line)] py-4">
          {ARCHIVE_FILTERS.map((f) => {
            const isActive = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilter(f.id);
                  setActiveIndex(null);
                }}
                aria-pressed={isActive}
                className={`group/filter relative flex items-baseline gap-2 text-lg sm:text-2xl font-black uppercase tracking-tight transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] ${
                  isActive ? 'text-[var(--gold-deep)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                <span>{f.label}</span>
                <span className="text-[10px] font-mono tabular-nums text-[var(--muted)]">
                  {counts[f.id] ?? 0}
                </span>
                <span
                  className={`absolute -bottom-1.5 left-0 h-px bg-[var(--gold)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? 'w-full' : 'w-0 group-hover/filter:w-full'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <p className="text-[11px] font-mono text-[var(--muted)]">
          {ARCHIVE_FILTERS.find((f) => f.id === filter)?.blurb}
        </p>
      </div>

      {/* Asymmetric mosaic */}
      <div className="grid grid-cols-12 gap-4 sm:gap-5 [grid-auto-flow:dense]">
        {visible.map((capture, i) => (
          <ArchiveTileCard
            key={capture.id}
            capture={capture}
            index={i}
            onOpen={() => setActiveIndex(i)}
          />
        ))}
      </div>

      {/* Exclusions */}
      <div className="border-t border-[var(--line)] pt-5 space-y-2">
        <div className="text-[10px] font-mono uppercase tracking-widest text-[var(--muted)]">
          Held back from the archive
        </div>
        <ul className="space-y-1">
          {ARCHIVE_EXCLUSIONS.map((x) => (
            <li key={x.file} className="text-[11px] font-mono text-[var(--muted)] leading-relaxed">
              <span className="text-[var(--muted)]">{x.file}</span> — {x.reason}
            </li>
          ))}
        </ul>
      </div>

      {/* Immersive viewer */}
      {active && (
        <div
          className="fixed inset-0 z-[60] bg-[var(--ink)]/97 backdrop-blur-xl animate-[fadeIn_0.2s_ease-out] flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label={`${active.title} — evidence capture`}
        >
          {/* Viewer chrome */}
          <div className="flex items-center justify-between gap-4 px-4 sm:px-8 py-3 border-b border-[var(--line)] shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <span className="px-2 py-0.5 bg-[var(--gold)] text-[9px] font-mono uppercase tracking-wider text-[var(--on-gold)] font-bold shrink-0">
                {CATEGORY_LABEL[active.category]}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--muted)] truncate">
                {active.platform} · {activeIndex! + 1} / {visible.length}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous capture"
                className="p-2 text-[var(--muted)] hover:text-[var(--on-gold)] hover:bg-[var(--gold)] border border-[var(--line-strong)] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next capture"
                className="p-2 text-[var(--muted)] hover:text-[var(--on-gold)] hover:bg-[var(--gold)] border border-[var(--line-strong)] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close viewer"
                className="p-2 text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--bone)] hover:bg-[var(--line-strong)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Viewer body */}
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
              {/* Stage */}
              <div className="lg:col-span-8">
                <div className="bg-white p-3 sm:p-6 flex items-center justify-center border border-[var(--line-strong)]">
                  <img
                    key={active.id}
                    src={active.src}
                    alt={active.alt}
                    width={active.width}
                    height={active.height}
                    className="max-w-full h-auto animate-[fadeIn_0.35s_ease-out]"
                  />
                </div>
                <p className="mt-3 text-xs text-[var(--muted)] leading-relaxed">{active.caption}</p>
              </div>

              {/* Read-out */}
              <div className="lg:col-span-4 space-y-6">
                <div>
                  <h4 className="text-xl sm:text-2xl font-black text-[var(--ink)] uppercase tracking-tight leading-tight">
                    {active.title}
                  </h4>
                </div>

                <div className="border border-[var(--line)]">
                  <div className="px-3 py-2 border-b border-[var(--line)] text-[10px] font-mono uppercase tracking-widest text-[var(--muted)]">
                    Legible in this capture
                  </div>
                  <dl className="divide-y divide-[var(--line)]">
                    {active.figures.map((f) => (
                      <div key={f.label} className="px-3 py-2.5 flex items-baseline justify-between gap-4">
                        <dt className="text-[10px] font-mono uppercase tracking-wider text-[var(--muted)]">
                          {f.label}
                        </dt>
                        <dd className="text-xs font-bold text-[var(--gold-deep)] tabular-nums text-right">
                          {f.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {active.caveats.length > 0 && (
                  <ul className="space-y-2">
                    {active.caveats.map((c) => (
                      <li key={c} className="flex items-start gap-2.5 text-[11px] text-[var(--muted)] leading-relaxed">
                        <Info className="w-3.5 h-3.5 text-[var(--gold-deep)] shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="p-3 bg-[var(--paper)] border border-[var(--line)] space-y-1.5 text-[10px] font-mono text-[var(--muted)] leading-relaxed">
                  <div className="flex items-center gap-1.5 text-[var(--gold-deep)]">
                    <Layers className="w-3 h-3" />
                    <span className="uppercase tracking-wider">Provenance</span>
                  </div>
                  <div>Source file: {active.sourceFile}</div>
                  <div>Shipped file: {active.derivative.replace(/-/g, ' ')}</div>
                  {active.duplicateOf && <div>Re-encode held back: {active.duplicateOf}</div>}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
