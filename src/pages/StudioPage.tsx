import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../motion/Reveal';
import { ReadingReveal } from '../components/ReadingReveal';
import { CredentialStrip } from '../components/LandingSections';
import { OfficesSection } from '../components/OfficesSection';
import { MediaPanel, ServiceIcon } from '../components/ServiceBits';
import { openChat } from '../app/chat';
import { ASSETS } from '../assets';
import { findService, SERVICE_PAGES, serviceStill, servicePath } from '../data/servicePages';

/**
 * The studio — who we are. Replaces a single heading and paragraph that read
 * as a placeholder. Built from things the site can already prove: the PCB
 * commission, the 28 venues, the published ad reports and the shipped sites.
 */

const PRINCIPLES = [
  {
    title: 'One team, no hand-offs',
    body: 'Strategy, design, development, film and production sit in one team, so your brief is never lost between agencies.'
  },
  {
    title: 'Proof over promises',
    body: 'We publish our numbers — ad reports, shipped sites, delivered trophies — and expect to be judged on them.'
  },
  {
    title: 'Made to be held',
    body: 'From a website to a championship trophy, we care how the finished thing looks, feels and performs in the real world.'
  },
  {
    title: 'Straight answers',
    body: 'If a budget won’t reach a goal, we say so before you spend it. Clear plans, clear reports, no jargon.'
  }
];

const MILESTONES = [
  { label: 'Pakistan Cricket Board', note: 'Official trophy supplier', image: ASSETS.trophyT009, to: '/trophies', icon: 'trophy' as const },
  // Fills itself from the procurement page's banner once the designer delivers it.
  { label: '28 first-class venues', note: 'Stadium equipment delivered', image: serviceStill(findService('technical-procurement')), to: '/tenders', icon: 'truck' as const },
  { label: '151,202 clicks', note: 'On one published Google Ads report', image: '/media/paid-media/gads-report-performance-totals-1600.webp', to: '/proof', contain: true },
  { label: 'Sites & apps shipped', note: 'ESS, HPL, Legend Labs, Rellio', image: ASSETS.projectEssOverview, to: '/work' }
];

export const StudioPage: React.FC = () => (
  <div className="bg-[var(--paper)]">
    {/* Heading */}
    <header className="pt-32 sm:pt-40 pb-16 px-6 max-w-7xl mx-auto">
      <Reveal>
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--gold-deep)]">The studio</div>
        <h1 className="mt-6 text-[3rem] leading-[0.95] sm:text-7xl lg:text-[7.5rem] font-medium tracking-[-0.04em] text-[var(--ink)]">
          We make brands
          <br />
          <span className="text-[var(--muted)]">people remember.</span>
        </h1>
      </Reveal>
      <Reveal delay={120} className="mt-10 grid lg:grid-cols-12 gap-8 items-end">
        <p className="lg:col-span-7 text-lg sm:text-xl leading-relaxed text-[var(--body)]">
          Vision Thrive is a creative and technology studio working from Lahore, Dubai and New York.
          We run the ads, build the websites, design the brands, film the content — and manufacture
          the trophies lifted at Pakistan Cricket Board series.
        </p>
        <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
          <button
            type="button"
            onClick={() => openChat('business')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[var(--ink)] text-[var(--paper)] text-sm font-semibold hover:bg-[var(--gold)] hover:text-[var(--on-gold)] transition-colors"
          >
            Work with us <ArrowUpRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => openChat('careers')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[var(--line-strong)] text-[var(--ink)] text-sm font-semibold hover:border-[var(--gold)] transition-colors"
          >
            Join the team
          </button>
        </div>
      </Reveal>
    </header>

    <Reveal className="px-4 sm:px-6 max-w-[1400px] mx-auto">
      <MediaPanel
        media={{ src: '/media/hero/hero-stream.mp4', alt: 'Vision Thrive showreel', kind: 'video' }}
        icon="pen"
        className="aspect-[16/10] sm:aspect-[16/7]"
      />
    </Reveal>

    {/* Statement */}
    <section className="py-24 sm:py-36 px-6 max-w-5xl mx-auto">
      <ReadingReveal
        text="We’ve grown into a studio that does the whole job. Ads that bring customers, websites that convert them, brands that make them trust you — and the physical things they keep. Our work is published, delivered and lifted on the field. We’re the team you call when you want to stand out and be able to prove it."
        className="text-2xl sm:text-4xl md:text-5xl font-medium leading-[1.2] tracking-[-0.02em] text-[var(--ink)]"
      />
    </section>

    <CredentialStrip />

    {/* Proof */}
    <section className="py-24 sm:py-32 px-6 max-w-7xl mx-auto">
      <Reveal>
        <h2 className="text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-[var(--ink)]">What we’ve done</h2>
      </Reveal>
      <div className="mt-12 grid sm:grid-cols-2 gap-5">
        {MILESTONES.map((m, i) => (
          <Reveal key={m.label} delay={i * 90}>
            <Link to={m.to} className="group block">
              <div className="relative overflow-hidden rounded-[28px] aspect-[16/11]">
                <MediaPanel
                  media={{ src: m.image, alt: m.note, fit: m.contain ? 'contain' : 'cover' }}
                  icon={m.icon ?? 'trophy'}
                  className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <div className="text-2xl font-medium text-[var(--ink)]">{m.label}</div>
                  <div className="mt-1 text-sm text-[var(--muted)]">{m.note}</div>
                </div>
                <span className="grid place-items-center w-11 h-11 rounded-full border border-[var(--line-strong)] text-[var(--ink)] group-hover:bg-[var(--ink)] group-hover:text-[var(--paper)] group-hover:rotate-45 transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>

    {/* Principles */}
    <section className="py-24 sm:py-32 px-6 bg-[var(--bone)] border-y border-[var(--line)]">
      <div className="max-w-7xl mx-auto">
        <Reveal className="grid lg:grid-cols-12 gap-6 items-end">
          <h2 className="lg:col-span-7 text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-[var(--ink)]">
            How we work
          </h2>
          <p className="lg:col-span-5 text-base sm:text-lg text-[var(--body)]">
            Four rules every project at Vision Thrive is run by.
          </p>
        </Reveal>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <div className="h-full rounded-[28px] bg-[var(--paper)] border border-[var(--line)] p-7">
                <div className="text-sm font-mono text-[var(--gold-deep)]">0{i + 1}</div>
                <h3 className="mt-10 text-2xl font-medium tracking-tight text-[var(--ink)]">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--body)]">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* Disciplines */}
    <section className="py-24 sm:py-32 px-6 max-w-7xl mx-auto">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-[var(--ink)]">
          {SERVICE_PAGES.length} services, one team
        </h2>
        <Link to="/services" className="text-sm font-semibold text-[var(--ink)] underline underline-offset-4 hover:text-[var(--gold-deep)]">
          Explore all services
        </Link>
      </Reveal>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {SERVICE_PAGES.map((s, i) => (
          <Reveal key={s.slug} delay={i * 40}>
            <Link
              to={servicePath(s.slug)}
              className="group flex items-center gap-4 rounded-2xl border border-[var(--line)] p-5 hover:border-[var(--gold)] hover:bg-[var(--bone)] transition-colors"
            >
              <span className="grid place-items-center w-11 h-11 rounded-full bg-[var(--bone)] group-hover:bg-[var(--gold)] transition-colors">
                <ServiceIcon icon={s.icon} className="w-5 h-5 text-[var(--ink)] group-hover:text-[var(--on-gold)]" />
              </span>
              <span className="flex-1 font-medium text-[var(--ink)]">{s.name}</span>
              <ArrowUpRight className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--ink)]" />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>

    {/* Hubs */}
    <OfficesSection />

    {/* Careers */}
    <section className="py-24 sm:py-32 px-4 sm:px-6 max-w-[1400px] mx-auto">
      <div className="on-ink relative overflow-hidden rounded-[32px] bg-[#0A0C0C] px-8 py-16 sm:px-16 sm:py-24 bg-[radial-gradient(90%_120%_at_85%_10%,rgba(206,162,90,0.25)_0%,rgba(10,12,12,0)_60%)]">
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--gold)]">Careers</div>
        <h2 className="mt-4 max-w-3xl text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-white">
          Designers, editors, developers and marketers — we’re hiring.
        </h2>
        <p className="mt-5 max-w-xl text-lg text-white/70">
          Send us your name, your area and a link to your work. It takes a minute.
        </p>
        <button
          type="button"
          onClick={() => openChat('careers')}
          className="mt-10 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[var(--gold)] text-[var(--on-gold)] text-sm font-bold hover:bg-[var(--gold-hover)] transition-colors"
        >
          Apply in the chat <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  </div>
);
