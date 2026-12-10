import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ServiceHero } from '../components/ServiceHero';
import { CinematicBand } from '../components/CinematicBand';
import { ClientMarquee } from '../components/ClientMarquee';
import { ROUTES } from '../app/routes';
import { useQuote } from '../app/quote';

/**
 * Phase A of docs/landing-redesign-plan.md.
 *
 * The opening, the showreel and the client strip stay; everything heavier has
 * moved to its own route. The index below is a placeholder so the homepage is
 * not a dead end in the meantime — Phase B replaces it with the designed
 * blocks (image hero, four service families, three work tiles, one proof
 * figure) from the canvas.
 */

const BLURBS: Record<string, string> = {
  '/services': 'Four families, ten divisions, from paid media to procurement.',
  '/work': 'Corporate websites, portals and products we designed and shipped.',
  '/proof': 'One verified Google Ads report and the 29-capture archive behind it.',
  '/trophies': 'The Pakistan Cricket Board commission and the awards catalogue.',
  '/tenders': 'Certified turf machinery and pitch systems across 28 first-class venues.',
  '/studio': 'How the three hubs operate as one team.',
  '/contact': 'New York, Dubai and Lahore — and how to start a project.'
};

export const HomePage = () => {
  const { openQuote } = useQuote();

  return (
    <>
      <ServiceHero onOpenQuote={() => openQuote()} onOpenQuoteWithDraft={openQuote} />
      <CinematicBand />
      <ClientMarquee />

      <section className="py-24 sm:py-32 bg-[var(--paper)] border-t border-[var(--line)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="pb-10 border-b border-[var(--line)]">
            <div className="text-xs font-mono uppercase tracking-widest text-[var(--gold-deep)]">
              Where to go next
            </div>
            <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-[var(--ink)]">
              Everything, one page at a time.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {ROUTES.map((route) => (
              <Link
                key={route.path}
                to={route.path}
                className="group flex flex-col justify-between gap-6 rounded-2xl border border-[var(--line)] hover:border-[var(--gold)]/60 bg-[var(--paper)] p-6 transition-colors"
              >
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--muted)]">
                    {route.path}
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-[var(--ink)] group-hover:text-[var(--gold-deep)] transition-colors">
                    {route.longLabel}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--body)] leading-relaxed">
                    {BLURBS[route.path]}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--gold-deep)]">
                  Open
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
