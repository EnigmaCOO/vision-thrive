import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { Reveal } from '../motion/Reveal';
import { ReadingReveal } from '../components/ReadingReveal';
import { MediaPanel, ServiceIcon } from '../components/ServiceBits';
import { Photo } from '../components/Photo';
import { openChat } from '../app/chat';
import { FAMILIES, findService, relatedImage, SERVICE_PAGES, servicePath } from '../data/servicePages';

/**
 * One service, laid out after Buzz Interactive's service pages:
 * heading -> keyword band -> four offerings -> process -> tools & sectors ->
 * related work -> FAQ -> call to action -> other services.
 */
export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams();
  const service = findService(slug);
  if (!service) return <Navigate to="/services" replace />;

  const family = FAMILIES.find((f) => f.id === service.family)!;
  const index = SERVICE_PAGES.indexOf(service);
  const next = SERVICE_PAGES[(index + 1) % SERVICE_PAGES.length];
  const others = SERVICE_PAGES.filter((s) => s.slug !== service.slug).slice(0, 6);

  return (
    <article className="bg-[var(--paper)]">
      {/* 1. Heading */}
      <header className="pt-32 sm:pt-40 pb-12 px-6 max-w-7xl mx-auto">
        <Reveal>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[var(--gold-deep)] hover:text-[var(--ink)] transition-colors"
          >
            <ServiceIcon icon={service.icon} className="w-3.5 h-3.5" />
            {family.name}
          </Link>
          <h1 className="mt-6 text-[3rem] leading-[0.95] sm:text-7xl lg:text-[7.5rem] font-medium tracking-[-0.04em] text-[var(--ink)]">
            {service.heading[0]}
            <br />
            <span className="text-[var(--muted)]">{service.heading[1]}</span>
          </h1>
        </Reveal>
        <Reveal delay={120} className="mt-10 grid lg:grid-cols-12 gap-8 items-end">
          <p className="lg:col-span-7 text-lg sm:text-xl leading-relaxed text-[var(--body)]">{service.intro}</p>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <button
              type="button"
              onClick={() => openChat('business')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[var(--ink)] text-[var(--paper)] text-sm font-semibold hover:bg-[var(--gold)] hover:text-[var(--on-gold)] transition-colors"
            >
              Start a project <ArrowUpRight className="w-4 h-4" />
            </button>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[var(--line-strong)] text-[var(--ink)] text-sm font-semibold hover:border-[var(--gold)] transition-colors"
            >
              See the work
            </Link>
          </div>
        </Reveal>
      </header>

      <Reveal className="px-4 sm:px-6 max-w-[1400px] mx-auto">
        <MediaPanel media={service.hero} icon={service.icon} priority className="aspect-[16/10] sm:aspect-[16/8]" sizes="100vw" />
      </Reveal>

      {/* 2. Keyword band */}
      <section aria-label={service.band[0]} className="py-20 sm:py-28 overflow-hidden">
        <div className="group flex">
          <div className="animate-marquee motion-reduce:animate-none" style={{ animationDuration: '40s' }}>
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center shrink-0" aria-hidden={copy === 1}>
                {service.band.map((word) => (
                  <span key={word} className="flex items-center">
                    <span className="px-6 sm:px-10 text-5xl sm:text-7xl lg:text-8xl font-medium tracking-[-0.03em] text-[var(--ink)] whitespace-nowrap">
                      {word}
                    </span>
                    <span className="text-[var(--gold)] text-4xl sm:text-6xl">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <p className="mt-10 px-6 max-w-3xl mx-auto text-center text-xs sm:text-sm font-mono uppercase tracking-[0.18em] leading-relaxed text-[var(--muted)]">
          {service.standfirst}
        </p>
      </section>

      {/* 3. Offerings */}
      <section className="px-6 max-w-7xl mx-auto">
        <Reveal className="max-w-3xl">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--gold-deep)]">What we do</div>
          <h2 className="mt-3 text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-[var(--ink)]">
            {service.name}, done properly.
          </h2>
        </Reveal>
        <div className="mt-16 space-y-20 sm:space-y-28">
          {service.offerings.map((o, i) => (
            <div key={o.title} className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <Reveal className={i % 2 ? 'lg:order-2' : ''}>
                <MediaPanel media={o.media} icon={service.icon} className="aspect-[4/3]" />
              </Reveal>
              <div className={i % 2 ? 'lg:order-1' : ''}>
                <div className="text-sm font-mono text-[var(--gold-deep)]">0{i + 1}</div>
                <h3 className="mt-3 text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[var(--ink)]">{o.title}</h3>
                <ReadingReveal text={o.body} className="mt-5 text-lg sm:text-xl leading-relaxed text-[var(--ink)]" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Process */}
      <section className="mt-28 sm:mt-36 px-6 max-w-7xl mx-auto">
        <Reveal className="grid lg:grid-cols-12 gap-6 items-end">
          <h2 className="lg:col-span-7 text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-[var(--ink)]">
            How we work
          </h2>
          <p className="lg:col-span-5 text-base sm:text-lg text-[var(--body)]">
            Simple, collaborative and written down, so you always know what happens next.
          </p>
        </Reveal>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {service.process.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <div className="h-full rounded-[28px] bg-[var(--bone)] border border-[var(--line)] p-7 hover:border-[var(--gold)]/60 transition-colors">
                <div className="grid place-items-center w-11 h-11 rounded-full bg-[var(--ink)] text-[var(--paper)] text-sm font-bold">
                  {i + 1}
                </div>
                <h3 className="mt-10 text-2xl font-medium tracking-tight text-[var(--ink)]">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--body)]">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. Sectors & tools */}
      <section className="mt-28 sm:mt-36 px-6 max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-5">
          <h2 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[var(--ink)]">
            Built for every sector
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[var(--body)]">
            From startups to government buyers, we tailor the work to the people you need to reach.
          </p>
          <div className="mt-10 text-xs font-mono uppercase tracking-[0.2em] text-[var(--muted)]">We work with</div>
          <div className="mt-4 flex flex-wrap gap-2">
            {service.tools.map((t) => (
              <span key={t} className="px-3.5 py-1.5 rounded-full border border-[var(--line-strong)] text-sm text-[var(--ink)]">
                {t}
              </span>
            ))}
          </div>
        </Reveal>
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {service.sectors.map((s, i) => (
            <Reveal key={s} delay={i * 50}>
              <div className="relative h-full min-h-[92px] rounded-2xl bg-[var(--paper)] border border-[var(--line)] shadow-[0_10px_30px_-18px_rgba(0,0,0,0.25)] px-5 py-4 flex items-end">
                <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[var(--gold)]" />
                <span className="text-[15px] font-medium text-[var(--ink)]">{s}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. Related work */}
      <section className="mt-28 sm:mt-36 px-6 max-w-7xl mx-auto">
        <Reveal>
          <h2 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[var(--ink)]">Proof & related work</h2>
        </Reveal>
        <div className="mt-10 grid md:grid-cols-2 gap-5">
          {service.related.map((r, i) => {
            const image = relatedImage(r);
            return (
            <Reveal key={r.to} delay={i * 100}>
              <Link to={r.to} className="group block relative overflow-hidden rounded-[28px] aspect-[16/10] bg-[#0A0C0C] on-ink">
                {image ? (
                  <Photo
                    src={image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                  />
                ) : (
                  <MediaPanel media={{ alt: '' }} icon={service.icon} className="absolute inset-0 !rounded-none" />
                )}
                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(10,12,12,0.9)_0%,rgba(10,12,12,0.1)_60%)]" />
                <div className="absolute inset-x-0 bottom-0 p-7 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-2xl font-medium text-white">{r.label}</div>
                    <div className="mt-1 text-sm text-white/70">{r.note}</div>
                  </div>
                  <span className="grid place-items-center w-11 h-11 rounded-full bg-white text-[#0A0C0C] transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
            );
          })}
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="mt-28 sm:mt-36 px-6 max-w-7xl mx-auto grid lg:grid-cols-12 gap-10">
        <Reveal className="lg:col-span-4">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--gold-deep)]">FAQ</div>
          <h2 className="mt-3 text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[var(--ink)]">
            If you’re wondering, we’re answering.
          </h2>
        </Reveal>
        <div className="lg:col-span-8 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {service.faqs.map((f) => (
            <Faq key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </section>

      {/* 8. Call to action */}
      <section className="mt-28 sm:mt-36 px-4 sm:px-6 max-w-[1400px] mx-auto">
        <div className="on-ink relative overflow-hidden rounded-[32px] bg-[#0A0C0C] px-8 py-16 sm:px-16 sm:py-24 bg-[radial-gradient(90%_120%_at_85%_10%,rgba(206,162,90,0.25)_0%,rgba(10,12,12,0)_60%)]">
          <h2 className="max-w-3xl text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-white">
            Ready to talk {service.name.toLowerCase()}?
          </h2>
          <p className="mt-5 max-w-xl text-lg text-white/70">
            Tell us what you need in two minutes. A real person replies within one working day.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openChat('business')}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[var(--gold)] text-[var(--on-gold)] text-sm font-bold hover:bg-[var(--gold-hover)] transition-colors"
            >
              Let’s work <ArrowUpRight className="w-4 h-4" />
            </button>
            <Link
              to={servicePath(next.slug)}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/25 text-white text-sm font-semibold hover:border-[var(--gold)] transition-colors"
            >
              Next: {next.name}
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Other services */}
      <section className="py-24 sm:py-32 px-6 max-w-7xl mx-auto">
        <div className="flex items-end justify-between gap-6">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[var(--ink)]">More services</h2>
          <Link to="/services" className="text-sm font-semibold text-[var(--ink)] underline underline-offset-4 hover:text-[var(--gold-deep)]">
            Explore all services
          </Link>
        </div>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {others.map((s) => (
            <Link
              key={s.slug}
              to={servicePath(s.slug)}
              className="group flex items-center gap-4 rounded-2xl border border-[var(--line)] p-5 hover:border-[var(--gold)] hover:bg-[var(--bone)] transition-colors"
            >
              <span className="grid place-items-center w-11 h-11 rounded-full bg-[var(--bone)] group-hover:bg-[var(--gold)] transition-colors">
                <ServiceIcon icon={s.icon} className="w-5 h-5 text-[var(--ink)] group-hover:text-[var(--on-gold)]" />
              </span>
              <span className="flex-1 font-medium text-[var(--ink)]">{s.name}</span>
              <ArrowUpRight className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--ink)] transition-colors" />
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
};

const Faq: React.FC<{ q: string; a: string }> = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-6 py-6 text-left"
      >
        <span className="text-lg sm:text-xl font-medium text-[var(--ink)]">{q}</span>
        <span className="shrink-0 grid place-items-center w-9 h-9 rounded-full border border-[var(--line-strong)] text-[var(--ink)]">
          {open ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </span>
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-6 pr-14 text-base leading-relaxed text-[var(--body)]">{a}</p>
        </div>
      </div>
    </div>
  );
};
