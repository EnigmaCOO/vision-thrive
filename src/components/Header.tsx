import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { TextRollLink } from './TextRollLink';
import { Link, useLocation } from 'react-router-dom';
import { StarMark } from './StarMark';
import { openChat } from '../app/chat';
import { ServiceIcon } from './ServiceBits';
import { FAMILIES, servicePath, servicesInFamily } from '../data/servicePages';

/**
 * The top bar, cut to Buzz Interactive's shape: the mark, five links, one
 * action. Services opens a black mega menu listing every service page by
 * family, as Buzz's does. Blueprint and the theme toggle live in the footer.
 */

/** Proof pages that sit beside the services rather than being one. */
const PROOF_LINKS = [
  { to: '/proof', label: 'Paid media results' },
  { to: '/trophies', label: 'PCB trophies' },
  { to: '/tenders', label: '28 stadiums' }
];

const MOBILE_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/studio', label: 'Studio' },
  { to: '/contact', label: 'Contact' }
];

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  // Hover opens the menu; a click that lands just after must not close it.
  const hoverOpenedAt = useRef(0);
  const { pathname } = useLocation();

  useEffect(() => {
    // While the bar sits over the showreel it stays transparent and turns
    // white (`on-ink` flips the tokens), so the star and links read on the
    // film. Once the hero has scrolled away it takes the page's own colours.
    const handleScroll = () => {
      const hero = document.querySelector<HTMLElement>('[data-hero]');
      const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
      setOverHero(heroBottom > 80);
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [pathname]);

  const onFilm = overHero && !mobileMenuOpen;

  // Close the drawer and the Services menu on every route change.
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setServicesOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [servicesOpen]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        onFilm
          ? 'on-ink !bg-transparent border-b border-transparent'
          : isScrolled
            ? 'bg-[var(--bone)]/95 border-b border-[var(--line)] shadow-xl backdrop-blur-md'
            : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="relative max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
        
        <Link
          to="/"
          aria-label="Vision Thrive — home"
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] shrink-0"
        >
          {/* The star alone, in the colour of the bar's text: black on a
              light page, white on a dark one or over the showreel. */}
          <StarMark
            label="Vision Thrive"
            className="h-9 sm:h-10 text-[var(--ink)] transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105"
          />
        </Link>

        <nav
          className="hidden lg:flex items-center gap-8 text-sm font-medium text-[var(--ink)]"
          aria-label="Main navigation"
        >
          <TextRollLink href="/" className="whitespace-nowrap">Home</TextRollLink>
          <TextRollLink href="/work" className="whitespace-nowrap">Work</TextRollLink>

          <div
            className="h-20 flex items-center"
            onMouseEnter={() => {
              hoverOpenedAt.current = Date.now();
              setServicesOpen(true);
            }}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() =>
                setServicesOpen((v) => (Date.now() - hoverOpenedAt.current < 600 ? true : !v))
              }
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-1.5 -mx-4 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--gold)] ${
                servicesOpen ? 'border-[var(--ink)]' : 'border-transparent hover:text-[var(--gold-deep)]'
              }`}
            >
              Services
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {/* Mega menu, after Buzz's: one column per family. */}
            <div
              className={`absolute left-6 right-6 top-[68px] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                servicesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2 pointer-events-none'
              }`}
            >
              <div className="rounded-[28px] bg-[#0A0C0C] text-white shadow-[0_40px_100px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10 p-8 xl:p-10">
                <div className="grid grid-cols-4 gap-8">
                  {FAMILIES.map((f) => (
                    <div key={f.id}>
                      <div className="text-2xl xl:text-[1.7rem] font-medium tracking-tight leading-tight">{f.name}</div>
                      <ul className="mt-5 space-y-1">
                        {servicesInFamily(f.id).map((s) => (
                          <li key={s.slug}>
                            <Link
                              to={servicePath(s.slug)}
                              className="group flex items-center gap-3 py-2 text-[15px] text-white/80 hover:text-white transition-colors"
                            >
                              <span className="grid place-items-center w-7 h-7 rounded-lg bg-white/10 group-hover:bg-[var(--gold)] transition-colors">
                                <ServiceIcon icon={s.icon} className="w-3.5 h-3.5 group-hover:text-[#0A0C0C]" />
                              </span>
                              <span className="group-hover:translate-x-0.5 transition-transform">{s.name}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-white/10 flex items-end justify-between gap-6">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/55">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--gold)]">Proof</span>
                    {PROOF_LINKS.map((p) => (
                      <Link key={p.to} to={p.to} className="hover:text-white transition-colors">
                        {p.label}
                      </Link>
                    ))}
                  </div>
                  <Link
                    to="/services"
                    className="text-3xl xl:text-4xl font-medium tracking-tight underline underline-offset-[6px] decoration-2 hover:text-[var(--gold)] transition-colors"
                  >
                    Explore all services
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <TextRollLink href="/studio" className="whitespace-nowrap">Studio</TextRollLink>
          <TextRollLink href="/contact" className="whitespace-nowrap">Contact</TextRollLink>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openChat()}
            className="group hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-[var(--on-gold)] bg-[var(--gold)] hover:bg-[var(--gold-hover)] transition-colors active:scale-95 focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
          >
            <span>Let's work</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 text-[var(--ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-[var(--bone)] border-b border-[var(--line-strong)] px-6 pt-4 pb-8 shadow-2xl">
          <nav className="flex flex-col max-h-[calc(100vh-9rem)] overflow-y-auto" aria-label="Mobile navigation" data-lenis-prevent>
            {MOBILE_LINKS.slice(0, 2).map((item) => (
              <Link key={item.to} to={item.to} className={`py-3 text-2xl font-bold tracking-tight border-b border-[var(--line)] transition-colors ${
                  pathname === item.to ? 'text-[var(--gold-deep)]' : 'text-[var(--ink)] hover:text-[var(--gold-deep)]'
                }`}>
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((v) => !v)}
              className="flex items-center justify-between py-3 text-2xl font-bold tracking-tight border-b border-[var(--line)] text-[var(--ink)]"
            >
              Services
              <ChevronDown className={`w-5 h-5 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobileServicesOpen && (
              <div className="py-3 border-b border-[var(--line)] space-y-4">
                {FAMILIES.map((f) => (
                  <div key={f.id}>
                    <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--gold-deep)]">{f.name}</div>
                    {servicesInFamily(f.id).map((s) => (
                      <Link
                        key={s.slug}
                        to={servicePath(s.slug)}
                        className="flex items-center gap-3 py-2 text-base font-medium text-[var(--ink)]"
                      >
                        <ServiceIcon icon={s.icon} className="w-4 h-4 text-[var(--muted)]" />
                        {s.name}
                      </Link>
                    ))}
                  </div>
                ))}
                <Link to="/services" className="inline-block pt-1 text-base font-semibold underline underline-offset-4 text-[var(--ink)]">
                  Explore all services
                </Link>
              </div>
            )}
            {MOBILE_LINKS.slice(2).map((item) => (
              <Link key={item.to} to={item.to} className={`py-3 text-2xl font-bold tracking-tight border-b border-[var(--line)] transition-colors ${
                  pathname === item.to ? 'text-[var(--gold-deep)]' : 'text-[var(--ink)] hover:text-[var(--gold-deep)]'
                }`}>
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              openChat();
            }}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-[var(--on-gold)] bg-[var(--gold)] hover:bg-[var(--gold-hover)]"
          >
            Let's work
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </header>
  );
};
