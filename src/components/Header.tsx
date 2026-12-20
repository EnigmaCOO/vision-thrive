import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sun, Moon, FileText } from 'lucide-react';
import { TextRollLink } from './TextRollLink';
import { Link, useLocation } from 'react-router-dom';
import { StarMark } from './StarMark';

interface HeaderProps {
  onOpenQuote: () => void;
  onOpenBlueprint: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenQuote,
  onOpenBlueprint,
  isDark,
  onToggleTheme
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
      {/* Strict 3-Zone Top Bar Contract with Official Logo */}
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
        
        {/* Zone 1: Single brand wordmark element lockup with Official Logo */}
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

        {/* Zone 2: 4–5 clean single-line text navigation links with TextRollLink */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-[var(--body)]" aria-label="Main Navigation">
          <TextRollLink href="/services" className="tracking-wide whitespace-nowrap shrink-0">
            Services
          </TextRollLink>
          <TextRollLink href="/work" className="tracking-wide whitespace-nowrap shrink-0">
            Work
          </TextRollLink>
          <TextRollLink href="/proof" className="tracking-wide whitespace-nowrap shrink-0">
            Paid Media
          </TextRollLink>
          <TextRollLink href="/trophies" className="tracking-wide whitespace-nowrap shrink-0">
            Awards
          </TextRollLink>
          <TextRollLink href="/trophies" className="tracking-wide whitespace-nowrap shrink-0">
            PCB Trophies
          </TextRollLink>
          <TextRollLink href="/tenders" className="tracking-wide whitespace-nowrap shrink-0">
            Tenders
          </TextRollLink>
          <TextRollLink href="/contact" className="tracking-wide whitespace-nowrap shrink-0">
            Hubs
          </TextRollLink>
          <button 
            type="button"
            onClick={onOpenBlueprint}
            className="hover:text-[var(--gold-deep)] transition-colors whitespace-nowrap shrink-0 tracking-wide flex items-center gap-1.5 text-[var(--muted)] cursor-pointer focus-visible:ring-1 focus-visible:ring-[var(--gold)]"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Blueprint</span>
          </button>
        </nav>

        {/* Zone 3: 1 primary action button with Star Gold Fill + utility controls */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--bone)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
          >
            {isDark ? <Sun className="w-4 h-4 text-[var(--gold-deep)]" /> : <Moon className="w-4 h-4 text-[var(--body)]" />}
          </button>

          {/* Layered Star Gold CTA Button matching Logo */}
          <button
            type="button"
            onClick={onOpenQuote}
            className="relative hidden sm:inline-flex items-center gap-2 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--on-gold)] bg-[var(--gold)] hover:bg-[var(--gold-hover)] rounded-none overflow-hidden group transition-all duration-300 active:scale-95 whitespace-nowrap shrink-0 cursor-pointer shadow-md shadow-[var(--gold)]/20 focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
          >
            <span className="relative z-10 transition-colors">Request Proposal</span>
            <ArrowUpRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="lg:hidden p-2 text-[var(--body)] hover:text-[var(--ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[var(--bone)] border-b border-[var(--line-strong)] px-6 py-6 space-y-4 shadow-2xl">
          <div className="flex items-center gap-3 pb-3 border-b border-[var(--line)]">
            <StarMark label="Vision Thrive" className="h-9 text-[var(--ink)]" />
          </div>
          <nav className="flex flex-col space-y-4 text-base font-medium text-[var(--body)]" aria-label="Mobile Navigation">
            <a 
              href="/services" 
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[var(--gold-deep)] transition-colors py-1"
            >
              Services & Divisions
            </a>
            <a 
              href="/work" 
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[var(--gold-deep)] transition-colors py-1"
            >
              Selected Digital Work
            </a>
            <a 
              href="/proof" 
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[var(--gold-deep)] transition-colors py-1"
            >
              Google Ads Evidence
            </a>
            <a 
              href="/trophies" 
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[var(--gold-deep)] transition-colors py-1"
            >
              Awards Collection & Protocols
            </a>
            <a 
              href="/trophies" 
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[var(--gold-deep)] transition-colors py-1"
            >
              PCB Flagship Trophies
            </a>
            <a 
              href="/tenders" 
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[var(--gold-deep)] transition-colors py-1"
            >
              Government Tenders & Stadiums (28 Venues)
            </a>
            <a 
              href="/contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[var(--gold-deep)] transition-colors py-1"
            >
              Global Hubs (USA · UAE · PK)
            </a>
            <button 
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBlueprint();
              }}
              className="text-left hover:text-[var(--gold-deep)] transition-colors py-1 flex items-center gap-2 text-[var(--gold-deep)] cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Execution Blueprint</span>
            </button>
          </nav>
          <div className="pt-4 border-t border-[var(--line)] flex justify-between items-center">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="w-full text-center py-3 text-xs font-bold uppercase tracking-wider text-[var(--on-gold)] bg-[var(--gold)] hover:bg-[var(--gold-hover)] cursor-pointer shadow-lg"
            >
              Request Proposal
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
