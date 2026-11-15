import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  FileSearch,
  Info,
  Maximize2,
  ShieldCheck,
  X
} from 'lucide-react';
import {
  GOOGLE_ADS_REPORT,
  PAID_MEDIA_EVIDENCE_NOTE,
  PaidMediaImageAsset,
  PaidMediaMetric
} from '../data/paidMediaRegistry';
import { PaidMediaArchive } from './PaidMediaArchive';
import { useBodyScrollLock } from '../motion';
import { MaskedHeading } from './MaskedHeading';
import { QuoteDraft } from '../types';

interface PaidMediaProofSectionProps {
  onOpenQuoteWithDraft: (draft: QuoteDraft) => void;
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Reveals a figure by counting up to its printed value. Never alters the value. */
const useRevealedFigure = (metric: PaidMediaMetric, active: boolean) => {
  const [display, setDisplay] = useState(active ? metric.value : null);

  useEffect(() => {
    if (!active) return;

    if (prefersReducedMotion()) {
      setDisplay(metric.value);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 1400;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // Cinematic ease-out so the figure settles rather than stops.
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = metric.numeric * eased;

      setDisplay(
        progress === 1
          ? metric.value
          : metric.prefix +
            current.toLocaleString('en-US', {
              minimumFractionDigits: metric.decimals,
              maximumFractionDigits: metric.decimals
            }) +
            metric.suffix
      );

      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    // Guarantee the printed value lands exactly, even if rAF is throttled
    // (background tab, reduced refresh rate) and the loop never reaches 1.
    const settle = window.setTimeout(() => setDisplay(metric.value), duration + 200);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
    };
  }, [active, metric]);

  return display ?? (metric.prefix + '0' + metric.suffix);
};

const MetricReadout: React.FC<{ metric: PaidMediaMetric; active: boolean; index: number }> = ({
  metric,
  active,
  index
}) => {
  const display = useRevealedFigure(metric, active);

  return (
    <div
      className="group/metric relative border-t border-white/10 pt-5 transition-colors duration-500 hover:border-[#F5CA12]/50"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div className="flex items-baseline justify-between gap-3">
        <div
          className="text-xs font-mono uppercase tracking-widest text-[#F5CA12]"
          title="Column label as printed in the source report"
        >
          {metric.sourceLabel}
        </div>
        <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
          Total row
        </div>
      </div>

      <div
        className="mt-1 font-black tracking-tighter text-white tabular-nums leading-none text-[clamp(2.75rem,7vw,4.75rem)]"
        aria-label={`${metric.sourceLabel}: ${metric.value}`}
      >
        <span aria-hidden="true">{display}</span>
      </div>

      <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
        {metric.readAs}
      </p>

      {/* Hairline sweep on hover */}
      <span className="absolute left-0 -top-px h-px w-0 bg-[#F5CA12] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/metric:w-full" />
    </div>
  );
};

export const PaidMediaProofSection: React.FC<PaidMediaProofSectionProps> = ({
  onOpenQuoteWithDraft
}) => {
  const [figuresRevealed, setFiguresRevealed] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [lightbox, setLightbox] = useState<PaidMediaImageAsset | null>(null);
  const metricsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = metricsRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFiguresRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useBodyScrollLock(lightbox !== null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const handleRequestPaidMedia = useCallback(() => {
    onOpenQuoteWithDraft({
      serviceId: 'digital-marketing',
      serviceName: 'Digital Marketing & Paid Media',
      serviceFamily: 'digital-growth',
      projectReference: 'Google Ads performance engagement'
    });
  }, [onOpenQuoteWithDraft]);

  const report = GOOGLE_ADS_REPORT;

  return (
    <section
      id="paid-media"
      className="relative py-24 sm:py-32 bg-[#032A33] border-t border-white/10 overflow-hidden"
    >
      {/* Ambient depth — pure CSS, no synthetic data implied */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-[#F5CA12]/5 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-6 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-white/10">
          <div className="space-y-4 max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#F5CA12]">
              {PAID_MEDIA_EVIDENCE_NOTE.eyebrow}
            </div>
            <MaskedHeading
              text={PAID_MEDIA_EVIDENCE_NOTE.heading}
              as="h2"
              className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase"
            />
            <p className="text-base text-slate-200 leading-relaxed">
              {PAID_MEDIA_EVIDENCE_NOTE.standfirst}
            </p>
          </div>

          <div className="p-3 bg-[#053E4A] border border-white/10 text-xs font-mono text-slate-300 max-w-sm shrink-0">
            <div className="flex items-center gap-2 text-[#F5CA12] font-bold">
              <ShieldCheck className="w-4 h-4 text-[#F5CA12]" />
              <span>Figure Integrity</span>
            </div>
            <p className="text-[11px] text-slate-300 mt-1">
              {PAID_MEDIA_EVIDENCE_NOTE.summingRule}
            </p>
          </div>
        </div>

        {/* Evidence Stage: figures beside the report they came from */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: the three verified headline figures */}
          <div ref={metricsRef} className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            {report.headlineMetrics.map((metric, i) => (
              <MetricReadout
                key={metric.id}
                metric={metric}
                active={figuresRevealed}
                index={i}
              />
            ))}

            <button
              type="button"
              onClick={handleRequestPaidMedia}
              className="group inline-flex items-center gap-2 px-6 py-3 bg-[#F5CA12] text-[#053E4A] hover:bg-[#FFD738] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5CA12] focus-visible:ring-offset-2 focus-visible:ring-offset-[#032A33]"
            >
              <span>Brief Us On Paid Search</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Right: the source report itself */}
          <div className="lg:col-span-7 space-y-5">
            <figure className="bg-[#053E4A] border border-white/10 shadow-2xl">
              <figcaption className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-white/10 text-[10px] font-mono uppercase tracking-widest text-slate-300">
                <span className="flex items-center gap-2 text-[#F5CA12]">
                  <FileSearch className="w-3.5 h-3.5" />
                  Source Report · Column Labels + Total Row
                </span>
                <span className="hidden sm:inline text-slate-500">
                  {report.rowCount} rows + total
                </span>
              </figcaption>

              <button
                type="button"
                onClick={() => setLightbox(report)}
                aria-label="Enlarge the source Google Ads report"
                className="group relative block w-full bg-white cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F5CA12]"
              >
                <img
                  src={report.src}
                  alt={report.alt}
                  width={report.width}
                  height={report.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#032A33]/90 text-[10px] font-mono uppercase tracking-wider text-[#F5CA12] border border-white/15 opacity-100 md:opacity-0 md:group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3" />
                  Enlarge
                </span>
              </button>

              <p className="px-4 py-3 text-[11px] font-mono text-slate-400 border-t border-white/10">
                {report.caption}
              </p>
            </figure>

            {/* The total row, transcribed with its own column labels */}
            <div className="border border-white/10 bg-[#053E4A]">
              <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-white/10 text-[10px] font-mono uppercase tracking-widest text-slate-400">
                <span>Total row, transcribed</span>
                <span className="sm:hidden text-slate-500">Scroll →</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <caption className="sr-only">
                    Total row of the source Google Ads performance report, with the report's own
                    column labels.
                  </caption>
                  <thead>
                    <tr>
                      {report.columnLabels.map((label) => (
                        <th
                          key={label}
                          scope="col"
                          className="px-2 py-2 text-[9px] sm:text-[10px] font-mono uppercase tracking-wide text-slate-400 align-bottom border-b border-white/10"
                        >
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      {report.totalRow.map((value, i) => (
                        <td
                          key={report.columnLabels[i]}
                          className={`px-2 py-3 text-[13px] font-semibold tabular-nums whitespace-nowrap ${
                            i < 3 ? 'text-[#F5CA12]' : 'text-slate-200'
                          }`}
                        >
                          {value}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Detailed view: withheld figures and open attribution questions */}
              <button
                type="button"
                onClick={() => setDetailOpen((v) => !v)}
                aria-expanded={detailOpen}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 border-t border-white/10 text-[11px] font-mono uppercase tracking-wider text-slate-300 hover:text-[#F5CA12] transition-colors cursor-pointer"
              >
                <span>What this report does and does not establish</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                    detailOpen ? 'rotate-180 text-[#F5CA12]' : ''
                  }`}
                />
              </button>

              <div
                className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  detailOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 pb-4 space-y-4 border-t border-white/5 pt-4">
                    {report.withheldFromHeadline.map((item) => (
                      <div
                        key={item.sourceLabel}
                        className="p-3 bg-[#032A33] border border-white/10 space-y-1"
                      >
                        <div className="flex items-baseline gap-2 font-mono">
                          <span className="text-[10px] uppercase tracking-wider text-slate-400">
                            {item.sourceLabel}
                          </span>
                          <span className="text-sm font-bold text-white tabular-nums">
                            {item.value}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-300 leading-relaxed">
                          {item.qualifier}
                        </p>
                      </div>
                    ))}

                    <ul className="space-y-2">
                      {report.unresolvedAttribution.map((note) => (
                        <li
                          key={note}
                          className="flex items-start gap-2.5 text-[11px] text-slate-300 leading-relaxed"
                        >
                          <Info className="w-3.5 h-3.5 text-[#F5CA12] shrink-0 mt-0.5" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* The full capture archive, on its own stage */}
        <div className="pt-8 border-t border-white/10">
          <PaidMediaArchive />
        </div>
      </div>

      {/* Evidence Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-md animate-[fadeIn_0.2s_ease-out]"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged evidence capture"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-[#053E4A] border border-white/20 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-5 py-3 border-b border-white/10">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#F5CA12]">
                Evidence Capture · Cropped Derivative
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close enlarged capture"
                className="p-1.5 text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white p-3 sm:p-6 flex items-center justify-center">
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                width={lightbox.width}
                height={lightbox.height}
                className="max-w-full h-auto"
              />
            </div>

            <p className="px-5 py-4 text-xs text-slate-300 leading-relaxed">
              {lightbox.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
