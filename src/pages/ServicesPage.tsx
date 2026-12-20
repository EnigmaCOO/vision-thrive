import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../motion/Reveal';
import { MediaPanel, ServiceIcon } from '../components/ServiceBits';
import { openChat } from '../app/chat';
import { FAMILIES, SERVICE_PAGES, servicePath, servicesInFamily } from '../data/servicePages';

/**
 * All services. Replaces the old pointer-reactive card grid, which read as
 * a spec sheet. Now: a statement, then each family as a chapter — a sticky
 * title on the left and large service rows on the right that preview the
 * service's picture on hover and open its own page.
 */
export const ServicesPage: React.FC = () => (
  <div className="bg-[var(--paper)]">
    <header className="pt-32 sm:pt-40 pb-16 sm:pb-24 px-6 max-w-7xl mx-auto">
      <Reveal>
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--gold-deep)]">Services</div>
        <h1 className="mt-6 text-[3rem] leading-[0.95] sm:text-7xl lg:text-[7.5rem] font-medium tracking-[-0.04em] text-[var(--ink)]">
          Everything you
          <br />
          need to grow.
          <br />
          <span className="text-[var(--muted)]">Under one roof.</span>
        </h1>
      </Reveal>
      <Reveal delay={120} className="mt-10 grid lg:grid-cols-12 gap-8 items-end">
        <p className="lg:col-span-7 text-lg sm:text-xl leading-relaxed text-[var(--body)]">
          Ads that bring customers. Websites and apps that convert them. Brands, film and the
          physical things people hold — from print to Pakistan Cricket Board trophies. One team,
          {` ${SERVICE_PAGES.length}`} services, offices in Lahore, Dubai and New York.
        </p>
        <div className="lg:col-span-5 flex flex-wrap gap-2 lg:justify-end">
          {FAMILIES.map((f) => (
            <a
              key={f.id}
              href={`#${f.id}`}
              className="px-4 py-2 rounded-full border border-[var(--line-strong)] text-sm font-medium text-[var(--ink)] hover:border-[var(--gold)] hover:bg-[var(--bone)] transition-colors"
            >
              {f.name}
            </a>
          ))}
        </div>
      </Reveal>
    </header>

    {FAMILIES.map((family, fi) => (
      <section
        key={family.id}
        id={family.id}
        className="scroll-mt-24 border-t border-[var(--line)] px-6"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 py-16 sm:py-24">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="text-sm font-mono text-[var(--gold-deep)]">0{fi + 1}</div>
              <h2 className="mt-3 text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[var(--ink)]">
                {family.name}
              </h2>
              <p className="mt-4 text-base text-[var(--body)] max-w-sm">{family.blurb}</p>
            </div>
          </div>
          <div className="lg:col-span-8">
            {servicesInFamily(family.id).map((s, i) => (
              <ServiceRow key={s.slug} slug={s.slug} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>
    ))}

    <section className="px-4 sm:px-6 pb-24 sm:pb-32 max-w-[1400px] mx-auto">
      <div className="on-ink relative overflow-hidden rounded-[32px] bg-[#0A0C0C] px-8 py-16 sm:px-16 sm:py-24 bg-[radial-gradient(90%_120%_at_85%_10%,rgba(206,162,90,0.25)_0%,rgba(10,12,12,0)_60%)]">
        <h2 className="max-w-3xl text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-white">
          Not sure which service you need?
        </h2>
        <p className="mt-5 max-w-xl text-lg text-white/70">
          Tell us what you’re trying to achieve. We’ll tell you honestly what will get you there.
        </p>
        <button
          type="button"
          onClick={() => openChat('business')}
          className="mt-10 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[var(--gold)] text-[var(--on-gold)] text-sm font-bold hover:bg-[var(--gold-hover)] transition-colors"
        >
          Let’s work <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  </div>
);

const ServiceRow: React.FC<{ slug: string; delay: number }> = ({ slug, delay }) => {
  const s = SERVICE_PAGES.find((x) => x.slug === slug)!;
  const [hover, setHover] = useState(false);
  return (
    <Reveal delay={delay}>
      <Link
        to={servicePath(s.slug)}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="group relative grid sm:grid-cols-[1fr_auto] items-center gap-6 py-8 border-b border-[var(--line)]"
      >
        <div className="flex items-start gap-5">
          <span className="mt-1 shrink-0 grid place-items-center w-12 h-12 rounded-full bg-[var(--bone)] group-hover:bg-[var(--gold)] transition-colors">
            <ServiceIcon icon={s.icon} className="w-5 h-5 text-[var(--ink)] group-hover:text-[var(--on-gold)]" />
          </span>
          <div>
            <h3 className="text-2xl sm:text-4xl font-medium tracking-[-0.02em] text-[var(--ink)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
              {s.name}
            </h3>
            <p className="mt-2 text-base text-[var(--body)] max-w-xl">{s.summary}</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-5">
          {/* The service's own picture, revealed on hover (desktop). */}
          <div
            className={`hidden lg:block w-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              hover ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
            aria-hidden="true"
          >
            <MediaPanel
              media={s.hero.kind === 'video' ? { src: s.hero.poster, alt: '' } : s.hero}
              icon={s.icon}
              className="aspect-[4/3] !rounded-2xl"
              sizes="160px"
            />
          </div>
          <span className="grid place-items-center w-12 h-12 rounded-full border border-[var(--line-strong)] text-[var(--ink)] group-hover:bg-[var(--ink)] group-hover:text-[var(--paper)] group-hover:rotate-45 transition-all duration-300">
            <ArrowUpRight className="w-5 h-5" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
};
